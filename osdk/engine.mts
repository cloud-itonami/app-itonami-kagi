// Dev-only, in-memory Foundry v2 host for the kagi ontology (JUN-1649). It applies the actions with
// the TS mirror of the native rules (`rules.mts`) and serves the objects, so `@osdk/client` and the
// generated SDK can be tested against the ontology. Not part of the native build, packaging or
// execution path. No network, no persistence, no signing, no seeds.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { field, hash, keysetProblem, apply, num, permitProblem, policyProblem, type HostInputs } from "./rules.mts";

export const ORIGIN = "https://kagi-dev.invalid";
export const ONTOLOGY_RID = "ri.ontology.local.ontology.itonami-kagi";

type Row = Record<string, unknown>;
type Wire = { ontology: Row; objectTypes: Record<string, { objectType: Row }>; actionTypes: Record<string, { parameters: Record<string, { required?: boolean; dataType: { type: string } }> }> };

const PK: Record<string, string> = {
  KagiKeySet: "genesis",
  KagiEpoch: "head",
  KagiManagementSlot: "slotKey",
  KagiDelegatePolicy: "policyDigest",
  KagiSigningRequest: "permitDigest",
  KagiRevocation: "head",
};

/** (source type, link) → (target type, source key, target key). */
const LINKS: Record<string, [string, string, string]> = {
  "KagiKeySet.epochs": ["KagiEpoch", "genesis", "genesis"],
  "KagiEpoch.keySet": ["KagiKeySet", "genesis", "genesis"],
  "KagiEpoch.managementSlots": ["KagiManagementSlot", "head", "head"],
  "KagiManagementSlot.epoch": ["KagiEpoch", "head", "head"],
  "KagiKeySet.revocations": ["KagiRevocation", "genesis", "genesis"],
  "KagiRevocation.keySet": ["KagiKeySet", "genesis", "genesis"],
  "KagiKeySet.signingRequests": ["KagiSigningRequest", "genesis", "keysetGenesis"],
  "KagiSigningRequest.keySet": ["KagiKeySet", "keysetGenesis", "genesis"],
  "KagiDelegatePolicy.signingRequests": ["KagiSigningRequest", "policyDigest", "policyDigest"],
  "KagiSigningRequest.policy": ["KagiDelegatePolicy", "policyDigest", "policyDigest"],
};

/** The host's trusted inputs for one keyset: clock, writer fence, parent head. The replay sequence is the host's own. */
export type HostClock = (keysetGenesis: string) => Omit<HostInputs, "lastSequence">;

export class KagiDevHost {
  readonly wire: Wire = JSON.parse(readFileSync(join(import.meta.dirname, "wire-metadata.json"), "utf8"));
  private readonly objects = new Map<string, Map<string, Row>>(Object.keys(PK).map((t) => [t, new Map()]));
  private readonly lastSequence = new Map<string, number>();

  private readonly hostInputs: HostClock;

  constructor(hostInputs: HostClock) {
    this.hostInputs = hostInputs;
  }

  rows(type: string): Row[] {
    return [...(this.objects.get(type)?.values() ?? [])];
  }

  private put(type: string, props: Row) {
    const pk = String(props[PK[type]!]);
    this.objects.get(type)!.set(pk, { __apiName: type, __primaryKey: pk, __title: pk, ...props });
  }

  /** The current verified state line of a keyset, derived only from admitted events. */
  stateOf(genesis: string): string {
    return String(this.objects.get("KagiKeySet")!.get(genesis)?.stateLine ?? "");
  }

  private admit(op: "any" | "revoke", p: Record<string, string>): string {
    const { trustedGenesis, event, managementSignatures, authorProof } = p as Record<string, string>;
    const kind = field(event!, 1);
    if (op === "revoke" && kind !== "revoke") return "keyset/operation";
    if (op === "any" && kind === "revoke") return "keyset/use-revoke-keyset";
    const previous = this.stateOf(trustedGenesis!);
    if (kind === "genesis" && previous !== "") return "keyset/genesis-exists";
    const problem = keysetProblem(previous, trustedGenesis!, event!, managementSignatures!, authorProof!);
    if (problem) return problem;
    const state = apply(previous, trustedGenesis!, event!, managementSignatures!, authorProof!);
    const head = hash(event!);
    const [, , ep, parent, author, policy, guards, threshold] = event!.split(" ");
    this.put("KagiKeySet", {
      genesis: trustedGenesis, head, epoch: num(ep!), status: field(state, 4), author, policyDigest: policy,
      guardians: guards, threshold: num(threshold!), stateLine: state,
    });
    this.put("KagiEpoch", { head, genesis: trustedGenesis, epoch: num(ep!), operation: kind, parent, author, policyDigest: policy, threshold: num(threshold!), eventLine: event });
    for (let i = 0; i < 3; i++) {
      const key = guards!.slice(i * 64, (i + 1) * 64);
      this.put("KagiManagementSlot", { slotKey: `${head}#${i}`, head, slot: i, publicKey: key, active: key !== "0".repeat(64) });
    }
    if (kind === "revoke") this.put("KagiRevocation", { head, genesis: trustedGenesis, epoch: num(ep!), author });
    return "";
  }

  private register(p: Record<string, string>): string {
    const policy = p.policy!;
    const problem = policyProblem(policy);
    if (problem) return problem;
    const [, role, scope, audience, delegate, purpose, ttl] = policy.split(" ");
    this.put("KagiDelegatePolicy", { policyDigest: hash(policy), role, scope, audience, delegate, purpose, maxTtlMs: num(ttl!), policyLine: policy });
    return "";
  }

  private check(p: Record<string, string>, execute: boolean): string {
    const permit = p.permit!;
    const genesis = field(permit, 1);
    const state = this.stateOf(genesis);
    if (!state) return "signer/state";
    const policyRow = this.objects.get("KagiDelegatePolicy")!.get(field(state, 6));
    if (!policyRow) return "signer/policy";
    const policy = String(policyRow.policyLine);
    const host = { ...this.hostInputs(genesis), lastSequence: this.lastSequence.get(genesis) ?? 0 };
    const problem = permitProblem(state, policy, permit, p.delegateSignature!, host);
    if (problem || !execute) return problem;
    // The host journal commits the sequence before anything is released.
    this.lastSequence.set(genesis, num(field(permit, 10)));
    const f = permit.split(" ");
    this.put("KagiSigningRequest", {
      permitDigest: hash(permit), keysetGenesis: genesis, head: f[2], epoch: num(f[3]!), policyDigest: hash(policy),
      purpose: f[4], scope: f[5], audience: f[6], bodyDigest: f[7], parent: f[8], fence: num(f[9]!), sequence: num(f[10]!),
      issuedMs: num(f[11]!), expiresMs: num(f[12]!), permitLine: permit,
    });
    return "";
  }

  private applyAction(name: string, body: { parameters?: Record<string, unknown>; options?: { mode?: string } }): [number, unknown] {
    const spec = this.wire.actionTypes[name];
    if (!spec) return [404, { errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound", parameters: { name } }];
    const params = body.parameters ?? {};
    const invalid = (message: string) => [200, { validation: { result: "INVALID", submissionCriteria: [{ configuredFailureMessage: message, result: "INVALID" }], parameters: {} } }] as [number, unknown];
    for (const [k, v] of Object.entries(params)) {
      if (!spec.parameters[k]) return invalid(`unknown parameter ${k}`);
      if (typeof v !== "string") return invalid(`parameter ${k} must be string`);
    }
    for (const [k, def] of Object.entries(spec.parameters)) if (def.required && params[k] == null) return invalid(`missing parameter ${k}`);
    const p = params as Record<string, string>;
    const execute = body.options?.mode !== "VALIDATE_ONLY";
    // Keyset events and policies are checked on a dry run against a snapshot, so validate-only changes nothing.
    const snapshot = execute ? undefined : this.snapshot();
    let problem: string;
    switch (name) {
      case "admit-keyset-event": problem = this.admit("any", p); break;
      case "revoke-keyset": problem = this.admit("revoke", p); break;
      case "register-delegate-policy": problem = this.register(p); break;
      case "check-signing-request": problem = this.check(p, execute); break;
      default: problem = "unknown action";
    }
    if (snapshot) this.restore(snapshot);
    if (problem) return invalid(problem);
    return [200, { validation: { result: "VALID", submissionCriteria: [], parameters: {} } }];
  }

  private snapshot() {
    return { objects: new Map([...this.objects].map(([t, m]) => [t, new Map(m)])), seq: new Map(this.lastSequence) };
  }

  private restore(s: ReturnType<KagiDevHost["snapshot"]>) {
    for (const [t, m] of s.objects) this.objects.set(t, m);
    this.lastSequence.clear();
    for (const [k, v] of s.seq) this.lastSequence.set(k, v);
  }

  private evaluate(set: Row): [string, Row[]] {
    switch (set.type) {
      case "base": {
        const t = String(set.objectType);
        if (!PK[t]) throw new Error(`unknown object type ${t}`);
        return [t, this.rows(t)];
      }
      case "filter": {
        const [t, rows] = this.evaluate(set.objectSet as Row);
        return [t, rows.filter((r) => matches(r, set.where as Row))];
      }
      case "searchAround": {
        const [t, rows] = this.evaluate(set.objectSet as Row);
        const spec = LINKS[`${t}.${String(set.link)}`];
        if (!spec) throw new Error(`unknown link ${t}.${String(set.link)}`);
        const [target, from, to] = spec;
        const keys = new Set(rows.map((r) => r[from]));
        return [target, this.rows(target).filter((r) => keys.has(r[to]))];
      }
      default:
        throw new Error("unsupported object set");
    }
  }

  /** A fetch for `createClient(ORIGIN, ONTOLOGY_RID, ...)`. Refuses every other origin. */
  createFetch(): typeof fetch {
    return async (input, init) => {
      const request = new Request(input, init);
      const url = new URL(request.url);
      if (url.origin !== ORIGIN) throw new Error("ROUTE_MISMATCH_FAIL_CLOSED");
      const raw = await request.text();
      const body = raw ? JSON.parse(raw) : {};
      const json = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
      const parts = url.pathname.split("/").filter(Boolean).slice(3).map(decodeURIComponent);
      if (parts.length === 0) return json(200, { data: [this.wire.ontology] });
      if (parts[0] !== ONTOLOGY_RID) return json(404, { errorCode: "NOT_FOUND", errorName: "OntologyNotFound", parameters: {} });
      const [, a, b, c] = parts;
      try {
        if (request.method === "GET" && a === "objectTypes" && b && c === "fullMetadata") return json(200, this.wire.objectTypes[b]);
        if (request.method === "GET" && a === "actionTypes" && b) return json(200, this.wire.actionTypes[b]);
        if (request.method === "POST" && a === "objectSets" && b === "loadObjects") {
          const [, rows] = this.evaluate(body.objectSet);
          return json(200, { data: rows, totalCount: String(rows.length) });
        }
        if (request.method === "POST" && a === "actions" && b && c === "apply") {
          const [status, data] = this.applyAction(b, body);
          return json(status, data);
        }
      } catch (e) {
        return json(400, { errorCode: "INVALID_ARGUMENT", errorName: "KagiDevHostError", parameters: { message: (e as Error).message } });
      }
      return json(404, { errorCode: "NOT_FOUND", errorName: "NotFound", parameters: {} });
    };
  }
}

function matches(row: Row, w: Row | undefined): boolean {
  if (!w) return true;
  const key = (w.field ?? (w.propertyIdentifier as Row | undefined)?.apiName) as string;
  switch (w.type) {
    case "and": return (w.value as Row[]).every((c) => matches(row, c));
    case "or": return (w.value as Row[]).some((c) => matches(row, c));
    case "not": return !matches(row, w.value as Row);
    case "eq": return row[key] === w.value;
    default: throw new Error(`unsupported filter ${String(w.type)}`);
  }
}
