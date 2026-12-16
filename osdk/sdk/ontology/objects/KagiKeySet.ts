import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KagiEpoch } from './KagiEpoch.js';
import type { KagiManagementSlot } from './KagiManagementSlot.js';
import type { KagiDelegatePolicy } from './KagiDelegatePolicy.js';
import type { KagiSigningRequest } from './KagiSigningRequest.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace KagiKeySet {
  export type PropertyKeys =
    | 'author'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'epoch'
    | 'executionMode'
    | 'genesis'
    | 'governanceStatus'
    | 'guardians'
    | 'head'
    | 'ontologyVerificationState'
    | 'policyDigest'
    | 'repositoryAnchorId'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly delegatePolicies: KagiDelegatePolicy.ObjectSet;
    readonly epochs: KagiEpoch.ObjectSet;
    readonly managementSlots: KagiManagementSlot.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly signingRequests: KagiSigningRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Author'
     */
    readonly author: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Epoch'
     */
    readonly epoch: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Genesis'
     */
    readonly genesis: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Guardians'
     */
    readonly guardians: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Head'
     */
    readonly head: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyDigest'
     */
    readonly policyDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KagiKeySet, KagiKeySet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiKeySet.Props = keyof KagiKeySet.Props,
  > = $Osdk.Instance<KagiKeySet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiKeySet.Props = keyof KagiKeySet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KagiKeySet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KagiKeySet';
  primaryKeyApiName: 'genesis';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KagiKeySet.ObjectSet;
    props: KagiKeySet.Props;
    linksType: KagiKeySet.Links;
    strictProps: KagiKeySet.StrictProps;
    requiredProps: 'genesis';
    apiName: 'KagiKeySet';
    description: 'One agent keyset identified by its independently pinned genesis digest, tracking the full lifecycle of Ed25519 management signing authority.';
    displayName: 'Kagi Key Set';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      delegatePolicies: $ObjectMetadata.Link<KagiDelegatePolicy, true>;
      epochs: $ObjectMetadata.Link<KagiEpoch, true>;
      managementSlots: $ObjectMetadata.Link<KagiManagementSlot, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      signingRequests: $ObjectMetadata.Link<KagiSigningRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'genesis';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Author'
       */
      author: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Epoch'
       */
      epoch: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Genesis'
       */
      genesis: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Guardians'
       */
      guardians: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Head'
       */
      head: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyDigest'
       */
      policyDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KagiKeySet';
    status: 'ACTIVE';
    titleProperty: 'genesis';
    type: 'object';
    visibility: undefined;
  };
}

export const KagiKeySet = {
  type: 'object',
  apiName: 'KagiKeySet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'genesis',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KagiKeySet',
  },
} satisfies KagiKeySet & { internalDoNotUseMetadata: { rid: string } } as KagiKeySet;
