// Dev-only TypeScript mirror of the native kagi signer rules (`kotoba/kagi/agent_signer.kotoba`).
// Owner decision 2026-12-08 (JUN-1649): option (a), a dev-only ontology. This file is a reference
// for the ontology and its tests. It is not part of the native build, packaging or execution path,
// and the native signer never falls back to it. Where the two disagree, the native code is right:
// report the difference rather than aligning the native side to this mirror.
//
// It verifies only. There is no signing and no seed handling here (no mirror of `kg-sign`), and the
// funds role is out of scope. Ed25519 verification uses node:crypto, as a dev oracle.
import { createHash, createPublicKey, verify } from "node:crypto";

const ZERO64 = "0".repeat(64);
const ZERO128 = "0".repeat(128);

export const hash = (s: string) => createHash("sha256").update(s, "utf8").digest("hex");
export const zero = (n: number) => "0".repeat(n);

export function isHex(s: string, n: number): boolean {
  return s.length === n && /^[0-9a-f]*$/.test(s);
}

export function isPublic(s: string): boolean {
  return isHex(s, 64) && s !== ZERO64 && s !== `01${"0".repeat(62)}`;
}

/** Printable ASCII, single spaces, no leading/trailing space, exactly `fields` fields, <= 4096 chars. */
export function isLine(s: string, fields: number): boolean {
  if (s.length === 0 || s.length > 4096) return false;
  if (!/^[\x21-\x7e]+( [\x21-\x7e]+)*$/.test(s)) return false;
  return s.split(" ").length === fields;
}

export function field(s: string, k: number): string {
  return s.split(" ")[k] ?? "";
}

/** Canonical nonnegative decimal <= 15 digits, no sign or leading zero; -1 otherwise. */
export function num(s: string): number {
  if (s.length === 0 || s.length > 15 || (s.length > 1 && s[0] === "0") || !/^[0-9]+$/.test(s)) return -1;
  return Number(s);
}

export function isLabel(s: string): boolean {
  return s.length > 0 && s.length <= 128 && /^[a-z0-9:._-]+$/.test(s);
}

export const guard = (keys: string, i: number) => keys.slice(i * 64, (i + 1) * 64);

export function guardsOk(keys: string, threshold: number): boolean {
  if (!isHex(keys, 192)) return false;
  const [a, b, c] = [0, 1, 2].map((i) => guard(keys, i));
  const count = [a, b, c].filter((k) => k !== ZERO64).length;
  return (
    threshold >= 1 &&
    threshold <= count &&
    [a, b, c].every((k) => k === ZERO64 || isPublic(k)) &&
    (a === ZERO64 || (a !== b && a !== c)) &&
    (b === ZERO64 || b !== c)
  );
}

export function ed25519Verify(publicHex: string, message: string, signatureHex: string): boolean {
  if (!isPublic(publicHex) || !isHex(signatureHex, 128)) return false;
  try {
    const key = createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x: Buffer.from(publicHex, "hex").toString("base64url") }, format: "jwk" });
    return verify(null, Buffer.from(message, "utf8"), key, Buffer.from(signatureHex, "hex"));
  } catch {
    return false;
  }
}

export function managementOk(keys: string, threshold: number, event: string, signatures: string): boolean {
  if (!guardsOk(keys, threshold) || !isHex(signatures, 384)) return false;
  let count = 0;
  for (let i = 0; i < 3; i++) {
    const signature = signatures.slice(i * 128, (i + 1) * 128);
    if (signature === ZERO128) continue;
    // Every supplied signature must verify; one bad slot refuses the whole proof.
    if (!ed25519Verify(guard(keys, i), `kagi.keyset.manage.v1\n${event}`, signature)) return false;
    count++;
  }
  return count >= threshold;
}

export type KeysetOp = "genesis" | "rotate" | "revoke" | "recover" | "govern";

export function event(op: KeysetOp, epoch: number, parent: string, author: string, policy: string, guards: string, threshold: number): string {
  return `kagi.keyset.event.v1 ${op} ${epoch} ${parent} ${author} ${policy} ${guards} ${threshold}`;
}

export function eventOk(e: string): boolean {
  return (
    isLine(e, 8) &&
    field(e, 0) === "kagi.keyset.event.v1" &&
    num(field(e, 2)) >= 0 &&
    isHex(field(e, 3), 64) &&
    isPublic(field(e, 4)) &&
    isHex(field(e, 5), 64) &&
    guardsOk(field(e, 6), num(field(e, 7)))
  );
}

export function stateProblem(state: string): string {
  if (!isLine(state, 9)) return "keyset/state-shape";
  if (field(state, 0) !== "kagi.keyset.state.v1") return "keyset/state-version";
  const ok =
    isHex(field(state, 1), 64) &&
    isHex(field(state, 2), 64) &&
    num(field(state, 3)) >= 0 &&
    (field(state, 4) === "active" || field(state, 4) === "revoked") &&
    isPublic(field(state, 5)) &&
    isHex(field(state, 6), 64) &&
    guardsOk(field(state, 7), num(field(state, 8)));
  return ok ? "" : "keyset/state-fields";
}

/** `kg-keyset-problem`: "" when the event is admitted on `previous` ("" for genesis). */
export function keysetProblem(previous: string, trustedGenesis: string, e: string, signatures: string, authorProof: string): string {
  if (!isHex(trustedGenesis, 64)) return "keyset/genesis-pin";
  if (!eventOk(e)) return "keyset/event-shape";
  if (previous !== "" && stateProblem(previous) !== "") return "keyset/previous-state";
  const op = field(e, 1);
  const epoch = num(field(e, 2));
  const parent = field(e, 3);
  const author = field(e, 4);
  const policy = field(e, 5);
  const guards = field(e, 6);
  const threshold = num(field(e, 7));
  const genesis = previous === "";
  const managementKeys = genesis ? guards : field(previous, 7);
  const managementThreshold = genesis ? threshold : num(field(previous, 8));
  const possession = genesis || op === "rotate" || op === "recover";
  if (genesis && op !== "genesis") return "keyset/genesis-required";
  if (genesis && (epoch !== 0 || parent !== ZERO64 || hash(e) !== trustedGenesis)) return "keyset/genesis-pin";
  if (!genesis && field(previous, 1) !== trustedGenesis) return "keyset/foreign-keyset";
  if (!genesis && (parent !== field(previous, 2) || epoch !== 1 + num(field(previous, 3)))) return "keyset/parent-or-epoch";
  if (!genesis && !["rotate", "recover", "revoke", "govern"].includes(op)) return "keyset/operation";
  if ((op === "rotate" || op === "revoke") && field(previous, 4) !== "active") return "keyset/not-active";
  if (op === "recover" && field(previous, 4) !== "revoked") return "keyset/not-revoked";
  if ((op === "rotate" || op === "recover") && author === field(previous, 5)) return "keyset/unchanged-author";
  if ((op === "revoke" || op === "govern") && author !== field(previous, 5)) return "keyset/author-change";
  if (op === "revoke" && (policy !== field(previous, 6) || guards !== field(previous, 7) || threshold !== num(field(previous, 8))))
    return "keyset/revoke-changes-policy";
  if (!managementOk(managementKeys, managementThreshold, e, signatures)) return "keyset/management-signature";
  if (possession && !ed25519Verify(author, `kagi.keyset.author.v1\n${e}`, authorProof)) return "keyset/author-possession";
  if (!possession && authorProof !== ZERO128) return "keyset/unexpected-author-proof";
  return "";
}

/** `kg-apply`: the next state line, or "" on refusal. */
export function apply(previous: string, trustedGenesis: string, e: string, signatures: string, authorProof: string): string {
  if (keysetProblem(previous, trustedGenesis, e, signatures, authorProof) !== "") return "";
  const op = field(e, 1);
  const revoked = op === "revoke" || (op === "govern" && field(previous, 4) === "revoked");
  return `kagi.keyset.state.v1 ${trustedGenesis} ${hash(e)} ${field(e, 2)} ${revoked ? "revoked" : "active"} ${field(e, 4)} ${field(e, 5)} ${field(e, 6)} ${field(e, 7)}`;
}

export function purposeAllowed(policy: string, purpose: string): boolean {
  const declared = field(policy, 5);
  return (
    (declared === purpose && declared !== "node-statements" && declared !== "cell-writes") ||
    (declared === "node-statements" && field(policy, 1) === "node" && (purpose === "node-declaration" || purpose === "node-heartbeat")) ||
    (declared === "cell-writes" && field(policy, 1) === "agent" && (purpose === "cell-action" || purpose === "state-commit"))
  );
}

/** `kg-policy-problem`, without the funds role (out of scope for this mirror: refused as role-purpose). */
export function policyProblem(policy: string): string {
  if (!isLine(policy, 7)) return "signer/policy-shape";
  if (field(policy, 0) !== "kagi.agent.policy.v1") return "signer/policy-version";
  const ttl = num(field(policy, 6));
  if (!(isLabel(field(policy, 2)) && isLabel(field(policy, 3)) && isPublic(field(policy, 4)) && ttl > 0 && ttl <= 60000))
    return "signer/policy-fields";
  const role = field(policy, 1);
  const purpose = field(policy, 5);
  const ok =
    (role === "agent" && ["cell-action", "state-commit", "cell-writes"].includes(purpose)) ||
    (role === "node" && ["node-declaration", "node-heartbeat", "node-statements"].includes(purpose));
  return ok ? "" : "signer/role-purpose";
}

export interface HostInputs {
  /** Trusted host clock (ms). */
  now: number;
  /** Last sequence from the host's replay journal. */
  lastSequence: number;
  /** The writer fence the host holds. */
  fence: number;
  /** The parent head the host holds. */
  parent: string;
}

/** `kg-permit-problem`: "" when the delegated operation may be signed by the author. */
export function permitProblem(state: string, policy: string, permit: string, signature: string, host: HostInputs): string {
  if (stateProblem(state) !== "") return "signer/state";
  if (field(state, 4) !== "active") return "signer/revoked";
  if (policyProblem(policy) !== "") return "signer/policy";
  if (hash(policy) !== field(state, 6)) return "signer/policy-pin";
  if (!(isLine(permit, 13) && field(permit, 0) === "kagi.agent.permit.v1")) return "signer/permit-shape";
  const epoch = num(field(permit, 3));
  const issued = num(field(permit, 11));
  const expires = num(field(permit, 12));
  const sequence = num(field(permit, 10));
  const requestedFence = num(field(permit, 9));
  if (field(permit, 1) !== field(state, 1) || field(permit, 2) !== field(state, 2) || epoch !== num(field(state, 3)))
    return "signer/keyset-head-epoch";
  if (!purposeAllowed(policy, field(permit, 4)) || field(permit, 5) !== field(policy, 2) || field(permit, 6) !== field(policy, 3))
    return "signer/purpose-scope-audience";
  if (!(isHex(field(permit, 7), 64) && isHex(field(permit, 8), 64))) return "signer/digest";
  if (host.fence < 0 || requestedFence < 0 || requestedFence !== host.fence || field(permit, 8) !== host.parent)
    return "signer/writer-fence-parent";
  if (host.lastSequence < 0 || sequence < 1 || sequence !== host.lastSequence + 1) return "signer/replay-or-sequence";
  if (host.now < 0 || issued < 0 || expires < issued || issued > host.now || host.now > expires || expires - issued > num(field(policy, 6)))
    return "signer/deadline";
  if (!ed25519Verify(field(policy, 4), permit, signature)) return "signer/delegate-signature";
  return "";
}
