// Replays the native signer gate (`test/native/agent_signer_gate.kotoba`) against the dev-only TS
// mirror (`rules.mts`), on the same public RFC 8032 vectors (`test/native/agent_signer_vectors.json`).
// The native gate has 32 cases. The two `kg-sign` cases are out of scope because this mirror never
// signs; the other 30 are mirrored one to one, with the native case names.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { apply, event, guardsOk, hash, isLine, keysetProblem, num, permitProblem, policyProblem, purposeAllowed, zero } from "./rules.mts";

const vectors = JSON.parse(await readFile(join(import.meta.dirname, "..", "test", "native", "agent_signer_vectors.json"), "utf8")) as {
  testOnly: boolean;
  values: Record<string, string>;
};
assert.equal(vectors.testOnly, true);
const v = (k: string) => {
  const value = vectors.values[k];
  assert(value !== undefined, `missing vector ${k}`);
  return value;
};

const genesisProblem = (pin: string, signatures: string, proof: string) => keysetProblem("", pin, v("genesis"), signatures, proof);
const permit = (state: string, policy: string, signature: string, now: number, lastSequence: number, fence: number, parent: string) =>
  permitProblem(state, policy, v("permit"), signature, { now, lastSequence, fence, parent });

const cases: Array<[string, () => boolean]> = [
  ["full keyset chain: genesis rotate revoke recover govern", () => {
    const pin = v("pin");
    const a = apply("", pin, v("genesis"), v("genesis-signatures"), v("genesis-proof"));
    const b = apply(a, pin, v("rotation"), v("rotation-signatures"), v("rotation-proof"));
    const c = apply(b, pin, v("revocation"), v("revocation-signatures"), v("revocation-proof"));
    const d = apply(c, pin, v("recovery"), v("recovery-signatures"), v("recovery-proof"));
    const e = apply(a, pin, v("govern"), v("govern-signatures"), v("govern-proof"));
    return a === v("genesis-state") && b === v("rotation-state") && c === v("revocation-state") && d === v("recovery-state") && e === v("govern-state");
  }],
  ["genesis requires independently pinned digest", () => genesisProblem(v("other-pin"), v("genesis-signatures"), v("genesis-proof")) === "keyset/genesis-pin"],
  ["one of three cannot satisfy two-of-three", () => genesisProblem(v("pin"), v("one-signature"), v("genesis-proof")) === "keyset/management-signature"],
  ["zero management signatures refused", () => genesisProblem(v("pin"), zero(384), v("genesis-proof")) === "keyset/management-signature"],
  ["author possession proof required", () => genesisProblem(v("pin"), v("genesis-signatures"), zero(128)) === "keyset/author-possession"],
  ["duplicate guardian keys refused", () => !guardsOk(v("public-0") + v("public-0") + v("public-2"), 2)],
  ["threshold above configured key count refused", () => !guardsOk(v("public-0") + zero(128), 2)],
  ["management signature cannot be reused as author proof", () =>
    genesisProblem(v("pin"), v("genesis-signatures"), v("genesis-signatures").slice(0, 128)) === "keyset/author-possession"],
  ["foreign keyset transition refused", () =>
    keysetProblem(v("genesis-state"), v("other-pin"), v("rotation"), v("rotation-signatures"), v("rotation-proof")) === "keyset/foreign-keyset"],
  ["old transition cannot be replayed on a newer head", () =>
    keysetProblem(v("rotation-state"), v("pin"), v("rotation"), v("rotation-signatures"), v("rotation-proof")) === "keyset/parent-or-epoch"],
  ["new management threshold is applied", () =>
    keysetProblem(v("govern-state"), v("pin"), event("rotate", 2, hash(v("govern")), v("public-0"), hash(v("policy2")), v("guards"), 3), zero(384), zero(128)) ===
      "keyset/management-signature"],
  ["valid delegated operation verifies", () => permit(v("genesis-state"), v("policy"), v("permit-signature"), 2000, 0, 7, v("zero")) === ""],
  ["revoked author cannot sign", () => permit(v("revocation-state"), v("policy"), v("permit-signature"), 2000, 0, 7, v("zero")) === "signer/revoked"],
  ["old key epoch cannot sign after rotation", () => permit(v("rotation-state"), v("policy"), v("permit-signature"), 2000, 0, 7, v("zero")) === "signer/keyset-head-epoch"],
  ["wrong delegate signature refused", () => permit(v("genesis-state"), v("policy"), v("bad-delegate-signature"), 2000, 0, 7, v("zero")) === "signer/delegate-signature"],
  ["replay sequence refused", () => permit(v("genesis-state"), v("policy"), v("permit-signature"), 2000, 1, 7, v("zero")) === "signer/replay-or-sequence"],
  ["writer fence mismatch refused", () => permit(v("genesis-state"), v("policy"), v("permit-signature"), 2000, 0, 8, v("zero")) === "signer/writer-fence-parent"],
  ["parent head mismatch refused", () => permit(v("genesis-state"), v("policy"), v("permit-signature"), 2000, 0, 7, v("other-pin")) === "signer/writer-fence-parent"],
  ["expired operation refused", () => permit(v("genesis-state"), v("policy"), v("permit-signature"), 30001, 0, 7, v("zero")) === "signer/deadline"],
  ["not-yet-valid operation refused", () => permit(v("genesis-state"), v("policy"), v("permit-signature"), 999, 0, 7, v("zero")) === "signer/deadline"],
  ["changed policy refused", () => permit(v("genesis-state"), v("policy2"), v("permit-signature"), 2000, 0, 7, v("zero")) === "signer/policy-pin"],
  ["node key policy cannot authorize an agent operation", () =>
    policyProblem(`kagi.agent.policy.v1 node mon:fixture-a hata:fixture-a ${v("public-1")} state-commit 30000`) === "signer/role-purpose"],
  ["agent key policy cannot authorize node declaration", () =>
    policyProblem(`kagi.agent.policy.v1 agent mon:fixture-a hata:fixture-a ${v("public-1")} node-declaration 30000`) === "signer/role-purpose"],
  ["canonical number overflow refused", () => num("1000000000000000") === -1],
  ["canonical number leading zero refused", () => num("01") === -1],
  ["trailing newline and duplicate spaces refused", () => !isLine(`${v("permit")}\n`, 13) && !isLine("a  b", 2)],
];

const node = () => `kagi.agent.policy.v1 node node:local tsukasa:local ${v("public-1")} node-statements 60000`;
const agent = () => `kagi.agent.policy.v1 agent mon:local hata:local ${v("public-1")} cell-writes 60000`;
cases.push(
  ["bounded node declaration and heartbeat purposes", () =>
    policyProblem(node()) === "" && purposeAllowed(node(), "node-declaration") && purposeAllowed(node(), "node-heartbeat")],
  ["bounded agent action and commit purposes", () =>
    policyProblem(agent()) === "" && purposeAllowed(agent(), "cell-action") && purposeAllowed(agent(), "state-commit")],
  ["purpose groups cannot cross node and agent roles", () => !purposeAllowed(node(), "cell-action") && !purposeAllowed(agent(), "node-heartbeat")],
  ["group labels are never action purposes", () => !purposeAllowed(node(), "node-statements") && !purposeAllowed(agent(), "cell-writes")],
);

test("the mirror covers 30 of the 32 native gate cases (the two kg-sign cases are out of scope)", async () => {
  const gate = await readFile(join(import.meta.dirname, "..", "test", "native", "agent_signer_gate.kotoba"), "utf8");
  const native = [...gate.matchAll(/cg-report "([^"]+)"/g)].map((m) => m[1]);
  assert.equal(native.length, 32);
  const outOfScope = ["native signature matches independent OpenSSL oracle", "another agent seed cannot sign this Cell author operation"];
  assert.deepEqual(
    native.filter((name) => !outOfScope.includes(name!)).sort(),
    cases.map(([name]) => name).sort(),
  );
});

for (const [name, run] of cases) {
  test(`native gate: ${name}`, () => assert.equal(run(), true));
}

test("negative controls: one flipped bit in any signature refuses", () => {
  const flip = (hex: string) => (hex[0] === "0" ? "1" : "0") + hex.slice(1);
  const sig = v("genesis-signatures");
  assert.equal(genesisProblem(v("pin"), flip(sig), v("genesis-proof")), "keyset/management-signature");
  assert.equal(genesisProblem(v("pin"), sig, flip(v("genesis-proof"))), "keyset/author-possession");
  assert.equal(permit(v("genesis-state"), v("policy"), flip(v("permit-signature")), 2000, 0, 7, v("zero")), "signer/delegate-signature");
  // A revoke or govern event must carry the all-zero author proof.
  assert.equal(
    keysetProblem(v("rotation-state"), v("pin"), v("revocation"), v("revocation-signatures"), v("rotation-proof")),
    "keyset/unexpected-author-proof",
  );
});
