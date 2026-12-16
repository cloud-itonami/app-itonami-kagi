import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKagiKeySet = defineObject({
  apiName: "KagiKeySet",
  displayName: "Kagi Key Set",
  pluralDisplayName: "Kagi Key Sets",
  description: "One agent keyset identified by its independently pinned genesis digest, tracking the full lifecycle of Ed25519 management signing authority.",
  primaryKeyPropertyApiName: "genesis",
  titlePropertyApiName: "genesis",
  implementsInterfaces: interfaceMapping,
  properties: {
    genesis: str(),
    head: str(),
    epoch: int(),
    status: str(),
    author: str(),
    policyDigest: str(),
    guardians: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKagiEpoch = defineObject({
  apiName: "KagiEpoch",
  displayName: "Kagi Epoch",
  pluralDisplayName: "Kagi Epochs",
  description: "One admitted keyset event (genesis, rotate, revoke, recover, or govern) forming the immutable event chain for a keyset.",
  primaryKeyPropertyApiName: "head",
  titlePropertyApiName: "head",
  implementsInterfaces: interfaceMapping,
  properties: {
    head: str(),
    parentHead: str(),
    epochNumber: int(),
    eventType: str(),
    timestamp: ts(),
    writerFence: int(),
    signature: str(),
    genesis: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKagiManagementSlot = defineObject({
  apiName: "KagiManagementSlot",
  displayName: "Kagi Management Slot",
  pluralDisplayName: "Kagi Management Slots",
  description: "One of up to three independent Ed25519 management signing slots within a keyset, each with its own rotation history.",
  primaryKeyPropertyApiName: "slotId",
  titlePropertyApiName: "slotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    slotId: str(),
    publicKey: str(),
    rotationCount: int(),
    lastRotationEpoch: int(),
    active: bool(),
    genesis: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKagiDelegatePolicy = defineObject({
  apiName: "KagiDelegatePolicy",
  displayName: "Kagi Delegate Policy",
  pluralDisplayName: "Kagi Delegate Policys",
  description: "A governance policy governing delegated signing sessions, distinct from node operator keys and financial authority.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    delegatePublicKey: str(),
    scope: str(),
    maxEpochs: int(),
    expiresAt: ts(),
    revoked: bool(),
    genesis: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKagiRevocation = defineObject({
  apiName: "KagiRevocation",
  displayName: "Kagi Revocation",
  pluralDisplayName: "Kagi Revocations",
  description: "An explicit revocation event targeting a keyset, management slot, or delegate policy.",
  primaryKeyPropertyApiName: "revocationId",
  titlePropertyApiName: "revocationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revocationId: str(),
    targetType: str(),
    targetId: str(),
    reason: str(),
    timestamp: ts(),
    confirmed: bool(),
    head: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKagiSigningRequest = defineObject({
  apiName: "KagiSigningRequest",
  displayName: "Kagi Signing Request",
  pluralDisplayName: "Kagi Signing Requests",
  description: "A request for the native signer to produce a cryptographic signature over a given payload, verified against current keyset state.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    payloadDigest: str(),
    requestedSlot: int(),
    status: str(),
    requestedAt: ts(),
    resolvedAt: ts(),
    genesis: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkKeySetHasEpoch = defineLink({
  apiName: "keySetHasEpoch",
  one: {
    object: objKagiKeySet,
    metadata: {
      apiName: "epochs",
      displayName: "epochs",
      pluralDisplayName: "epochs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiEpoch,
    metadata: {
      apiName: "keySet",
      displayName: "keySet",
      pluralDisplayName: "keySet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "genesis",
});

export const linkKeySetHasManagementSlot = defineLink({
  apiName: "keySetHasManagementSlot",
  one: {
    object: objKagiKeySet,
    metadata: {
      apiName: "managementSlots",
      displayName: "managementSlots",
      pluralDisplayName: "managementSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiManagementSlot,
    metadata: {
      apiName: "keySet",
      displayName: "keySet",
      pluralDisplayName: "keySet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "genesis",
});

export const linkKeySetHasDelegatePolicy = defineLink({
  apiName: "keySetHasDelegatePolicy",
  one: {
    object: objKagiKeySet,
    metadata: {
      apiName: "delegatePolicies",
      displayName: "delegatePolicies",
      pluralDisplayName: "delegatePolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiDelegatePolicy,
    metadata: {
      apiName: "keySet",
      displayName: "keySet",
      pluralDisplayName: "keySet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "genesis",
});

export const linkEpochHasRevocation = defineLink({
  apiName: "epochHasRevocation",
  one: {
    object: objKagiEpoch,
    metadata: {
      apiName: "revocations",
      displayName: "revocations",
      pluralDisplayName: "revocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiRevocation,
    metadata: {
      apiName: "epoch",
      displayName: "epoch",
      pluralDisplayName: "epoch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "head",
});

export const linkKeySetHasSigningRequest = defineLink({
  apiName: "keySetHasSigningRequest",
  one: {
    object: objKagiKeySet,
    metadata: {
      apiName: "signingRequests",
      displayName: "signingRequests",
      pluralDisplayName: "signingRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiSigningRequest,
    metadata: {
      apiName: "keySet",
      displayName: "keySet",
      pluralDisplayName: "keySet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "genesis",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kagiNativeSignerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kagiNativeSignerGovernedRecords",
      displayName: "kagiNativeSignerGovernedRecords",
      pluralDisplayName: "kagiNativeSignerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiKeySet,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kagiNativeSignerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kagiNativeSignerDomainItems",
      displayName: "kagiNativeSignerDomainItems",
      pluralDisplayName: "kagiNativeSignerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKagiKeySet,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdmitKeysetEvent = defineCreateObjectAction({
  objectType: objKagiEpoch,
  apiName: "admit-keyset-event",
  displayName: "Admit Keyset Event",
  description: "Admit a new keyset event (genesis, rotate, revoke, recover, or govern) into the immutable event chain, verifying parent head, writer fence, and replay sequence against host-provide",
  status: "active",
  parameterConfiguration: {
    head: reqStr(),
    parentHead: reqStr(),
    epochNumber: reqInt(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDelegatePolicy = defineCreateObjectAction({
  objectType: objKagiDelegatePolicy,
  apiName: "register-delegate-policy",
  displayName: "Register Delegate Policy",
  description: "Register a new delegate policy for a keyset, binding a delegated Ed25519 public key to a defined scope and epoch limit under current management policy.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    delegatePublicKey: reqStr(),
    scope: reqStr(),
    maxEpochs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeKeyset = defineCreateObjectAction({
  objectType: objKagiRevocation,
  apiName: "revoke-keyset",
  displayName: "Revoke Keyset",
  description: "Create an explicit revocation event targeting a keyset, requiring threshold guardian confirmation before taking effect.",
  status: "active",
  parameterConfiguration: {
    revocationId: reqStr(),
    targetType: reqStr(),
    targetId: reqStr(),
    reason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckSigningRequest = defineCreateObjectAction({
  objectType: objKagiSigningRequest,
  apiName: "check-signing-request",
  displayName: "Check Signing Request",
  description: "Verify a pending signing request against current keyset state, management slot availability, and delegate policy constraints to determine approval or rejection.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    payloadDigest: reqStr(),
    requestedSlot: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateManagementSlot = defineCreateObjectAction({
  objectType: objKagiManagementSlot,
  apiName: "rotate-management-slot",
  displayName: "Rotate Management Slot",
  description: "Initiate an explicit author rotation for a management slot, incrementing the rotation count and updating the active public key.",
  status: "active",
  parameterConfiguration: {
    slotId: reqStr(),
    publicKey: reqStr(),
    rotationCount: reqInt(),
    lastRotationEpoch: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
