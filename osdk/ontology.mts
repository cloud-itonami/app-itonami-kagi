// Dev-only OSDK ontology for kagi (owner decision 2026-12-08, JUN-1649: "Dev-only ontology (a)").
// It describes the native signer's public model: keysets, their epochs, management slots, delegate
// policies, signing requests and revocations. It is not part of the native build, packaging or
// execution path, and the native signer never falls back to it.
//
// Every action verifies only. Nothing here signs, generates or holds a seed. Trusted inputs stay
// with the host, as in the native rules: the genesis pin is set per keyset at the first admitted
// event, and the clock, replay sequence, writer fence and parent head come from the host
// (`engine.mts`), never from action parameters.
import { defineAction, defineLink, defineObject } from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const long = () => ({ type: "long" as const });
const bool = () => ({ type: "boolean" as const });

export const keySet = defineObject({
  apiName: "KagiKeySet",
  displayName: "Kagi Key Set",
  pluralDisplayName: "Kagi Key Sets",
  description: "One agent keyset, identified by its independently pinned genesis digest. `stateLine` is the native kagi.keyset.state.v1 line.",
  primaryKeyPropertyApiName: "genesis",
  titlePropertyApiName: "genesis",
  properties: {
    genesis: str(),
    head: str(),
    epoch: int(),
    status: str(),
    author: str(),
    policyDigest: str(),
    guardians: str(),
    threshold: int(),
    stateLine: str(),
  },
});

export const epoch = defineObject({
  apiName: "KagiEpoch",
  displayName: "Kagi Epoch",
  pluralDisplayName: "Kagi Epochs",
  description: "One admitted keyset event (genesis, rotate, revoke, recover or govern). `head` is the SHA-256 of the event line.",
  primaryKeyPropertyApiName: "head",
  titlePropertyApiName: "operation",
  properties: {
    head: str(),
    genesis: str(),
    epoch: int(),
    operation: str(),
    parent: str(),
    author: str(),
    policyDigest: str(),
    threshold: int(),
    eventLine: str(),
  },
});

export const managementSlot = defineObject({
  apiName: "KagiManagementSlot",
  displayName: "Kagi Management Slot",
  pluralDisplayName: "Kagi Management Slots",
  description: "One of the three guardian public-key slots an epoch sets. An unused slot is all zero. Individual multisignature, not threshold cryptography.",
  primaryKeyPropertyApiName: "slotKey",
  titlePropertyApiName: "slotKey",
  properties: {
    slotKey: str(),
    head: str(),
    slot: int(),
    publicKey: str(),
    active: bool(),
  },
});

export const delegatePolicy = defineObject({
  apiName: "KagiDelegatePolicy",
  displayName: "Kagi Delegate Policy",
  pluralDisplayName: "Kagi Delegate Policies",
  description: "A kagi.agent.policy.v1 line: one exact role, scope, audience, delegate, purpose and maximum TTL. `policyDigest` is what a keyset state pins.",
  primaryKeyPropertyApiName: "policyDigest",
  titlePropertyApiName: "purpose",
  properties: {
    policyDigest: str(),
    role: str(),
    scope: str(),
    audience: str(),
    delegate: str(),
    purpose: str(),
    maxTtlMs: int(),
    policyLine: str(),
  },
});

export const signingRequest = defineObject({
  apiName: "KagiSigningRequest",
  displayName: "Kagi Signing Request",
  pluralDisplayName: "Kagi Signing Requests",
  description:
    "A delegated permit the host checked and admitted (kg-permit-problem returned no problem). Admission advances the host replay sequence. It is not a signature: this ontology never signs.",
  primaryKeyPropertyApiName: "permitDigest",
  titlePropertyApiName: "purpose",
  properties: {
    permitDigest: str(),
    keysetGenesis: str(),
    head: str(),
    epoch: int(),
    policyDigest: str(),
    purpose: str(),
    scope: str(),
    audience: str(),
    bodyDigest: str(),
    parent: str(),
    fence: long(),
    sequence: long(),
    issuedMs: long(),
    expiresMs: long(),
    permitLine: str(),
  },
});

export const revocation = defineObject({
  apiName: "KagiRevocation",
  displayName: "Kagi Revocation",
  pluralDisplayName: "Kagi Revocations",
  description: "An admitted revoke event. A revoked keyset signs nothing until a recover event with a different author is admitted.",
  primaryKeyPropertyApiName: "head",
  titlePropertyApiName: "head",
  properties: {
    head: str(),
    genesis: str(),
    epoch: int(),
    author: str(),
  },
});

const link = (apiName: string, one: { apiName: string }, oneName: string, many: { apiName: string }, manyName: string, fk: string) =>
  defineLink({
    apiName,
    one: { object: one as typeof keySet, metadata: { apiName: oneName } },
    toMany: { object: many as typeof keySet, metadata: { apiName: manyName } },
    manyForeignKeyProperty: fk,
  });

export const keySetEpochs = link("kagi-keyset-epochs", keySet, "epochs", epoch, "keySet", "genesis");
export const epochSlots = link("kagi-epoch-management-slots", epoch, "managementSlots", managementSlot, "epoch", "head");
export const keySetRevocations = link("kagi-keyset-revocations", keySet, "revocations", revocation, "keySet", "genesis");
export const keySetSigningRequests = link("kagi-keyset-signing-requests", keySet, "signingRequests", signingRequest, "keySet", "keysetGenesis");
export const policySigningRequests = link("kagi-policy-signing-requests", delegatePolicy, "signingRequests", signingRequest, "policy", "policyDigest");

const text = (id: string, displayName: string, description: string) => ({
  id,
  displayName,
  description,
  type: "string" as const,
  validation: { required: true, allowedValues: { type: "text" as const } },
});

const adds = (...objectTypes: Array<{ apiName: string }>) =>
  objectTypes.map((o) => ({
    type: "addObjectRule" as const,
    addObjectRule: { objectTypeId: o.apiName, propertyValues: {}, structFieldValues: {} },
  }));

const keysetEventParameters = [
  text("trustedGenesis", "Trusted genesis pin", "The independently pinned SHA-256 of the genesis event (operator/installer input). Must match the keyset's pin after genesis."),
  text("event", "Event", "The exact kagi.keyset.event.v1 line."),
  text("managementSignatures", "Management signatures", "Three 128-hex Ed25519 slots over kagi.keyset.manage.v1 + event; all-zero for an absent slot."),
  text("authorProof", "Author proof", "Ed25519 possession proof over kagi.keyset.author.v1 + event for genesis/rotate/recover; all zero for revoke/govern."),
];

export const admitKeysetEvent = defineAction({
  apiName: "admit-keyset-event",
  displayName: "Admit keyset event",
  description:
    "kg-keyset-problem / kg-apply. Admit a genesis, rotate, recover or govern event on the host's current state of that keyset. Refused events change nothing.",
  status: "active",
  parameters: keysetEventParameters,
  rules: adds(keySet, epoch, managementSlot),
});

export const revokeKeyset = defineAction({
  apiName: "revoke-keyset",
  displayName: "Revoke keyset",
  description: "kg-keyset-problem / kg-apply for a revoke event only. The author, policy and guardians stay unchanged; prior guardians must authorize.",
  status: "active",
  parameters: keysetEventParameters,
  rules: adds(keySet, epoch, managementSlot, revocation),
});

export const registerDelegatePolicy = defineAction({
  apiName: "register-delegate-policy",
  displayName: "Register delegate policy",
  description: "kg-policy-problem. Record a policy line so a keyset state can pin its digest. Registration grants nothing by itself.",
  status: "active",
  parameters: [text("policy", "Policy", "The exact kagi.agent.policy.v1 line.")],
  rules: adds(delegatePolicy),
});

export const checkSigningRequest = defineAction({
  apiName: "check-signing-request",
  displayName: "Check signing request",
  description:
    "kg-permit-problem. Check a delegated permit against the keyset's verified state, its pinned policy and the host's clock, replay sequence, writer fence and parent head. Admission records the request and advances the sequence. It never signs.",
  status: "active",
  parameters: [
    text("permit", "Permit", "The exact kagi.agent.permit.v1 line."),
    text("delegateSignature", "Delegate signature", "The delegate's 128-hex Ed25519 signature over the permit line."),
  ],
  rules: adds(signingRequest),
});
