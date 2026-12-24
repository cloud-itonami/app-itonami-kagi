// Recovery and compromise drill on the dev-only mirror of the native signer rules (`rules.mts`).
// It plays the software part of issue #3 with synthetic operators: the three guardians and the
// authors are throwaway in-memory keys, made for each run and never written or printed.
// A real ceremony (separate people, places and hardware keys) is an owner step; this is not one.
import assert from "node:assert/strict";
import { generateKeyPairSync, sign, type KeyObject } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { apply, event, field, hash, keysetProblem, permitProblem, zero, type KeysetOp } from "./rules.mts";

interface TestKey {
  publicHex: string;
  secret: KeyObject;
}
function testKey(): TestKey {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  return { publicHex: Buffer.from(publicKey.export({ format: "jwk" }).x!, "base64url").toString("hex"), secret: privateKey };
}
const signHex = (key: TestKey, text: string) => sign(null, Buffer.from(text, "utf8"), key.secret).toString("hex");
const NONE = zero(128);
const manage = (e: string, slots: Array<TestKey | null>) => slots.map((k) => (k ? signHex(k, `kagi.keyset.manage.v1\n${e}`) : NONE)).join("");
const possess = (e: string, author: TestKey) => signHex(author, `kagi.keyset.author.v1\n${e}`);

const [g0, g1, g2, outsider] = [testKey(), testKey(), testKey(), testKey()];
const [lostAuthor, newAuthor, rivalAuthor, delegate] = [testKey(), testKey(), testKey(), testKey()];
const guards = g0.publicHex + g1.publicHex + g2.publicHex;
const policyLine = `kagi.agent.policy.v1 agent mon:drill hata:drill ${delegate.publicHex} state-commit 30000`;
const policy = hash(policyLine);
const genesis = event("genesis", 0, zero(64), lostAuthor.publicHex, policy, guards, 2);
const pin = hash(genesis);
const active = apply("", pin, genesis, manage(genesis, [g0, g1, null]), possess(genesis, lostAuthor));
assert.notEqual(active, "");

const next = (state: string, op: KeysetOp, author: string, p = policy, g = guards, t = 2) =>
  event(op, Number(field(state, 3)) + 1, field(state, 2), author, p, g, t);
const revokeEvent = next(active, "revoke", lostAuthor.publicHex);
const revoked = apply(active, pin, revokeEvent, manage(revokeEvent, [null, g1, g2]), NONE);
assert.equal(field(revoked, 4), "revoked");
const recoverEvent = next(revoked, "recover", newAuthor.publicHex);
const problem = (e: string, signatures: string, author: TestKey, state = revoked) => keysetProblem(state, pin, e, signatures, possess(e, author));

test("any two of three guardians recover a compromised author without the old key", () => {
  for (const slots of [[g0, g1, null], [g0, null, g2], [null, g1, g2], [g0, g1, g2]]) {
    const recovered = apply(revoked, pin, recoverEvent, manage(recoverEvent, slots), possess(recoverEvent, newAuthor));
    assert.equal(field(recovered, 4), "active");
    assert.equal(field(recovered, 5), newAuthor.publicHex);
    assert.equal(field(recovered, 3), "2");
  }
});

test("the lost author key cannot recover itself, and cannot sign afterwards", () => {
  const self = next(revoked, "recover", lostAuthor.publicHex);
  assert.equal(problem(self, manage(self, [g0, g1, null]), lostAuthor), "keyset/unchanged-author");
  // Only the replacement key's own possession proof is accepted.
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, g1, null]), lostAuthor), "keyset/author-possession");

  const recovered = apply(revoked, pin, recoverEvent, manage(recoverEvent, [g0, g1, null]), possess(recoverEvent, newAuthor));
  const permitFor = (state: string) =>
    `kagi.agent.permit.v1 ${field(state, 1)} ${field(state, 2)} ${field(state, 3)} state-commit mon:drill hata:drill ${hash("body")} ${zero(64)} 7 1 1000 2000`;
  const check = (state: string, permit: string) =>
    permitProblem(state, policyLine, permit, signHex(delegate, permit), { now: 1500, lastSequence: 0, fence: 7, parent: zero(64) });
  assert.equal(check(active, permitFor(active)), "", "the permit was good before the revocation");
  assert.equal(check(revoked, permitFor(active)), "signer/revoked");
  assert.equal(check(recovered, permitFor(active)), "signer/keyset-head-epoch");
  assert.equal(check(recovered, permitFor(recovered)), "");
});

test("below the threshold, or with an unavailable or malicious member, recovery is refused", () => {
  const refused = "keyset/management-signature";
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, null, null]), newAuthor), refused);
  assert.equal(problem(recoverEvent, manage(recoverEvent, [null, null, null]), newAuthor), refused);
  // One member approving twice: the same signature in another member's slot.
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, g0, null]), newAuthor), refused);
  // A person outside the quorum, and a member who signed another event.
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, outsider, null]), newAuthor), refused);
  const other = next(revoked, "recover", rivalAuthor.publicHex);
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, null, null]).slice(0, 128) + manage(other, [null, g1, null]).slice(128), newAuthor), refused);
  // A bad approval refuses the proof even when two good ones are present.
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, g1, outsider]), newAuthor), refused);
});

test("one physical key under two member names is refused", () => {
  const aliased = g0.publicHex + g0.publicHex + g2.publicHex;
  const e = event("genesis", 0, zero(64), lostAuthor.publicHex, policy, aliased, 2);
  assert.equal(keysetProblem("", hash(e), e, manage(e, [g0, g0, null]), possess(e, lostAuthor)), "keyset/event-shape");
  const govern = next(revoked, "govern", lostAuthor.publicHex, policy, aliased);
  assert.equal(keysetProblem(revoked, pin, govern, manage(govern, [g0, g1, null]), NONE), "keyset/event-shape");
});

test("policy or guardian substitution needs the current guardians, and a revoke cannot carry one", () => {
  const swapped = next(active, "revoke", lostAuthor.publicHex, hash("attacker policy"));
  assert.equal(keysetProblem(active, pin, swapped, manage(swapped, [g0, g1, null]), NONE), "keyset/revoke-changes-policy");
  // The proposed new guardians cannot approve their own appointment.
  const [a, b, c] = [testKey(), testKey(), testKey()];
  const takeover = next(revoked, "recover", rivalAuthor.publicHex, policy, a.publicHex + b.publicHex + c.publicHex);
  assert.equal(problem(takeover, manage(takeover, [a, b, c]), rivalAuthor), "keyset/management-signature");
  // A signature made for one policy does not carry to an event that names another.
  const otherPolicy = next(revoked, "recover", newAuthor.publicHex, hash("attacker policy"));
  assert.equal(problem(otherPolicy, manage(recoverEvent, [g0, g1, null]), newAuthor), "keyset/management-signature");
});

test("of two competing recoveries only the first is admitted, and recovery needs a prior revoke", () => {
  const rival = next(revoked, "recover", rivalAuthor.publicHex);
  assert.equal(problem(rival, manage(rival, [null, g1, g2]), rivalAuthor), "", "both children are valid alone");
  const first = apply(revoked, pin, recoverEvent, manage(recoverEvent, [g0, g1, null]), possess(recoverEvent, newAuthor));
  assert.equal(problem(rival, manage(rival, [null, g1, g2]), rivalAuthor, first), "keyset/parent-or-epoch");
  assert.equal(problem(recoverEvent, manage(recoverEvent, [g0, g1, null]), newAuthor, first), "keyset/parent-or-epoch");
  // Two forks of equal height: a child of one is not admitted on the other.
  const forks = [hash("policy a"), hash("policy b")].map((p) => {
    const e = next(revoked, "govern", lostAuthor.publicHex, p);
    return apply(revoked, pin, e, manage(e, [g0, g1, null]), NONE);
  });
  const child = next(forks[0]!, "recover", newAuthor.publicHex);
  assert.equal(problem(child, manage(child, [g0, g1, null]), newAuthor, forks[0]), "");
  assert.equal(problem(child, manage(child, [g0, g1, null]), newAuthor, forks[1]), "keyset/parent-or-epoch");
  const early = next(active, "recover", newAuthor.publicHex);
  assert.equal(problem(early, manage(early, [g0, g1, null]), newAuthor, active), "keyset/not-revoked");
});

test("the native path does not reference this dev-only package, and the mirror cannot sign", async () => {
  const repo = join(import.meta.dirname, "..");
  let read = 0;
  for (const dir of ["kotoba", "bin", "test/native"]) {
    for (const entry of await readdir(join(repo, dir), { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      assert(!/osdk\//.test(await readFile(join(entry.parentPath, entry.name), "utf8")), `${dir}/${entry.name} references osdk/`);
      read++;
    }
  }
  assert(read > 10);
  for (const lock of ["native.lock.json", "native-local-host.lock.json", "native-funds-host.lock.json"]) {
    assert(!(await readFile(join(repo, lock), "utf8")).includes("osdk"), lock);
  }
  const rules = await readFile(join(import.meta.dirname, "rules.mts"), "utf8");
  assert(!/import \{[^}]*\b(sign|createPrivateKey|generateKeyPairSync)\b[^}]*\} from "node:crypto"/.test(rules));
});
