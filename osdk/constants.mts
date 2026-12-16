export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kagi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kagi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaginativesigner" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKagi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kagi Native Agent Signing Authority" as const;
export const ONTOLOGY_SUMMARY = "Ontology for native agent keyset lifecycle, epoch governance, delegate policy management, and cryptographic signing authority within the kagi native signer system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kagiNativeSignerToRepositoryAnchor",
    "fromObject": "KagiKeySet",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kagiNativeSignerToCanonicalParent",
    "fromObject": "KagiKeySet",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 30 as const;
export const SDK_PACKAGE_NAME = "@itonami/kagi-native-signer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KagiKeySet": "genesis",
  "KagiEpoch": "head",
  "KagiManagementSlot": "slotId",
  "KagiDelegatePolicy": "policyId",
  "KagiRevocation": "revocationId",
  "KagiSigningRequest": "requestId"
} as const;
export const ACTION_BINDINGS = {
  "admit-keyset-event": {
    "objectType": "KagiEpoch",
    "primaryKey": "head"
  },
  "register-delegate-policy": {
    "objectType": "KagiDelegatePolicy",
    "primaryKey": "policyId"
  },
  "revoke-keyset": {
    "objectType": "KagiRevocation",
    "primaryKey": "revocationId"
  },
  "check-signing-request": {
    "objectType": "KagiSigningRequest",
    "primaryKey": "requestId"
  },
  "rotate-management-slot": {
    "objectType": "KagiManagementSlot",
    "primaryKey": "slotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
