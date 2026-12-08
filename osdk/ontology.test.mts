// The kagi dev-only ontology through the real @osdk/client and the generated SDK, against the
// dev-only in-memory host (`engine.mts`), on the native public test vectors.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { ActionValidationError, createClient } from "@osdk/client";
import { KagiDevHost, ONTOLOGY_RID, ORIGIN } from "./engine.mts";
import {
  admitKeysetEvent,
  checkSigningRequest,
  KagiDelegatePolicy,
  KagiEpoch,
  KagiKeySet,
  registerDelegatePolicy,
  revokeKeyset,
} from "./sdk/dist/index.js";

const repo = join(import.meta.dirname, "..");
const vectors = JSON.parse(await readFile(join(repo, "test", "native", "agent_signer_vectors.json"), "utf8")) as { values: Record<string, string> };
const v = (k: string) => vectors.values[k]!;
const pin = v("pin");

function setup() {
  const host = new KagiDevHost(() => ({ now: 2000, fence: 7, parent: v("zero") }));
  const client = createClient(ORIGIN, ONTOLOGY_RID, async () => "kagi-dev", undefined, host.createFetch());
  const ev = (name: "genesis" | "rotation" | "revocation" | "recovery" | "govern") => ({
    trustedGenesis: pin,
    event: v(name),
    managementSignatures: v(`${name}-signatures`),
    authorProof: v(`${name}-proof`),
  });
  return { host, client, ev };
}

async function rejected(work: Promise<unknown>, problem: string) {
  await assert.rejects(work, (e: unknown) => {
    assert(e instanceof ActionValidationError, String(e));
    const criteria = (e.validation as { submissionCriteria: Array<{ configuredFailureMessage: string }> }).submissionCriteria;
    assert.equal(criteria[0]?.configuredFailureMessage, problem);
    return true;
  });
}

test("ontology shape: 6 objects, 5 links, 4 verify-only actions", async () => {
  const { ontology } = JSON.parse(await readFile(join(import.meta.dirname, "ontology.json"), "utf8")) as {
    ontology: { objectTypes: Record<string, unknown>; linkTypes: Record<string, unknown>; actionTypes: Record<string, unknown> };
  };
  assert.deepEqual(Object.keys(ontology.objectTypes).sort(), [
    "KagiDelegatePolicy", "KagiEpoch", "KagiKeySet", "KagiManagementSlot", "KagiRevocation", "KagiSigningRequest",
  ]);
  assert.equal(Object.keys(ontology.linkTypes).length, 5);
  assert.deepEqual(Object.keys(ontology.actionTypes).sort(), ["admit-keyset-event", "check-signing-request", "register-delegate-policy", "revoke-keyset"]);
  // No action takes a seed or a host-owned input.
  const params = JSON.stringify(ontology.actionTypes);
  for (const forbidden of ["seed", "nowMs", "lastSequence", "fence\"", "privateKey"]) assert(!params.includes(forbidden), forbidden);
});

test("the native keyset chain through OSDK actions reproduces the native states", async () => {
  const { host, client, ev } = setup();
  await client(admitKeysetEvent).applyAction(ev("genesis"));
  assert.equal((await client(KagiKeySet).fetchOne(pin)).stateLine, v("genesis-state"));
  await client(admitKeysetEvent).applyAction(ev("rotation"));
  assert.equal(host.stateOf(pin), v("rotation-state"));
  // A revoke goes through revoke-keyset only.
  await rejected(client(admitKeysetEvent).applyAction(ev("revocation")), "keyset/use-revoke-keyset");
  await rejected(client(revokeKeyset).applyAction(ev("recovery")), "keyset/operation");
  await client(revokeKeyset).applyAction(ev("revocation"));
  const revoked = await client(KagiKeySet).fetchOne(pin);
  assert.equal(revoked.stateLine, v("revocation-state"));
  assert.equal(revoked.status, "revoked");
  await client(admitKeysetEvent).applyAction(ev("recovery"));
  assert.equal(host.stateOf(pin), v("recovery-state"));

  const keyset = await client(KagiKeySet).fetchOne(pin);
  const epochs = await keyset.$link.epochs.fetchPage();
  assert.deepEqual(epochs.data.map((e) => e.operation).sort(), ["genesis", "recover", "revoke", "rotate"]);
  assert.equal((await keyset.$link.revocations.fetchPage()).data.length, 1);
  const genesisEpoch = await client(KagiEpoch).fetchOne(pin);
  const slots = await genesisEpoch.$link.managementSlots.fetchPage();
  assert.deepEqual(slots.data.map((s) => s.active), [true, true, true]);
});

test("refused events change nothing, and validate-only never writes", async () => {
  const { host, client, ev } = setup();
  await rejected(client(admitKeysetEvent).applyAction({ ...ev("genesis"), managementSignatures: v("one-signature") }), "keyset/management-signature");
  await rejected(client(admitKeysetEvent).applyAction({ ...ev("genesis"), trustedGenesis: v("other-pin") }), "keyset/genesis-pin");
  assert.equal(host.stateOf(pin), "");
  const dry = await client(admitKeysetEvent).applyAction(ev("genesis"), { $validateOnly: true });
  assert.equal(dry.result, "VALID");
  assert.equal(host.stateOf(pin), "", "validate-only admits nothing");
  await client(admitKeysetEvent).applyAction(ev("genesis"));
  await rejected(client(admitKeysetEvent).applyAction(ev("genesis")), "keyset/genesis-exists");
  // An old transition cannot be replayed on a newer head.
  await client(admitKeysetEvent).applyAction(ev("rotation"));
  await rejected(client(admitKeysetEvent).applyAction(ev("rotation")), "keyset/parent-or-epoch");
  // Unknown or wrong-typed parameters, including host-owned inputs, are refused.
  // The client already refuses an undeclared parameter; the host refuses one on the wire too.
  await assert.rejects(client(admitKeysetEvent).applyAction({ ...ev("govern"), nowMs: "1" } as never));
  const raw = await host.createFetch()(`${ORIGIN}/api/v2/ontologies/${ONTOLOGY_RID}/actions/admit-keyset-event/apply`, {
    method: "POST",
    body: JSON.stringify({ parameters: { ...ev("govern"), nowMs: "1" }, options: { mode: "VALIDATE_AND_EXECUTE" } }),
  });
  assert.equal(((await raw.json()) as { validation: { result: string } }).validation.result, "INVALID");
  assert.equal(host.stateOf(pin), v("rotation-state"));
});

test("signing requests use the host's clock, fence, parent and replay sequence, and never sign", async () => {
  const { client, ev } = setup();
  const request = { permit: v("permit"), delegateSignature: v("permit-signature") };
  await rejected(client(checkSigningRequest).applyAction(request), "signer/state");
  await client(admitKeysetEvent).applyAction(ev("genesis"));
  await rejected(client(checkSigningRequest).applyAction(request), "signer/policy");
  await client(registerDelegatePolicy).applyAction({ policy: v("policy") });
  await rejected(client(registerDelegatePolicy).applyAction({ policy: v("policy").replace("state-commit", "node-declaration") }), "signer/role-purpose");
  assert.equal((await client(KagiDelegatePolicy).fetchPage()).data.length, 1);

  await rejected(client(checkSigningRequest).applyAction({ ...request, delegateSignature: v("bad-delegate-signature") }), "signer/delegate-signature");
  assert.equal((await client(checkSigningRequest).applyAction(request, { $validateOnly: true })).result, "VALID");
  await client(checkSigningRequest).applyAction(request);
  // The host committed sequence 1, so the same permit is now a replay.
  await rejected(client(checkSigningRequest).applyAction(request), "signer/replay-or-sequence");

  const keyset = await client(KagiKeySet).fetchOne(pin);
  const requests = await keyset.$link.signingRequests.fetchPage();
  assert.equal(requests.data.length, 1);
  assert.equal(requests.data[0]?.sequence, 1);
  const policy = await requests.data[0]!.$link.policy.fetchOne();
  assert.equal(policy.purpose, "state-commit");
});

test("a revoked keyset admits no signing request", async () => {
  const { client, ev } = setup();
  await client(admitKeysetEvent).applyAction(ev("genesis"));
  await client(registerDelegatePolicy).applyAction({ policy: v("policy") });
  await client(admitKeysetEvent).applyAction(ev("rotation"));
  await client(revokeKeyset).applyAction(ev("revocation"));
  await rejected(client(checkSigningRequest).applyAction({ permit: v("permit"), delegateSignature: v("permit-signature") }), "signer/revoked");
});

test("the native path does not reference this dev-only package", async () => {
  const native = ["kotoba", "bin", "test/native"];
  for (const dir of native) {
    for (const entry of await readdir(join(repo, dir), { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const text = await readFile(join(entry.parentPath, entry.name), "utf8").catch(() => "");
      assert(!/osdk\//.test(text), `${dir}/${entry.name} references osdk/`);
    }
  }
  for (const lock of ["native.lock.json", "native-local-host.lock.json", "native-funds-host.lock.json"]) {
    assert(!(await readFile(join(repo, lock), "utf8")).includes("osdk"), lock);
  }
  // The mirror verifies only: it never imports a signing primitive.
  const rules = await readFile(join(import.meta.dirname, "rules.mts"), "utf8");
  assert(!/import \{[^}]*\bsign\b[^}]*\} from "node:crypto"/.test(rules));
});
