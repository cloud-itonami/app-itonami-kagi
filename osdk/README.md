<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kagi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kagi-v1`
- **Display Name**: Kagi Native Agent Signing Authority
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kagiNativeSignerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kagiNativeSignerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 30 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KagiKeySet` (PK: `genesis`) — One agent keyset identified by its independently pinned genesis digest, tracking the full lifecycle of Ed25519 management signing authority.
- `KagiEpoch` (PK: `head`) — One admitted keyset event (genesis, rotate, revoke, recover, or govern) forming the immutable event chain for a keyset.
- `KagiManagementSlot` (PK: `slotId`) — One of up to three independent Ed25519 management signing slots within a keyset, each with its own rotation history.
- `KagiDelegatePolicy` (PK: `policyId`) — A governance policy governing delegated signing sessions, distinct from node operator keys and financial authority.
- `KagiRevocation` (PK: `revocationId`) — An explicit revocation event targeting a keyset, management slot, or delegate policy.
- `KagiSigningRequest` (PK: `requestId`) — A request for the native signer to produce a cryptographic signature over a given payload, verified against current keyset state.
