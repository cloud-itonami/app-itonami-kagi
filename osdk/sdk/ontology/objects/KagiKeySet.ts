import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KagiEpoch } from './KagiEpoch.js';
import type { KagiRevocation } from './KagiRevocation.js';
import type { KagiSigningRequest } from './KagiSigningRequest.js';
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
    'author' | 'epoch' | 'genesis' | 'guardians' | 'head' | 'policyDigest' | 'stateLine' | 'status' | 'threshold';

  export interface Links {
    readonly epochs: KagiEpoch.ObjectSet;
    readonly revocations: KagiRevocation.ObjectSet;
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
     *   display name: 'Epoch'
     */
    readonly epoch: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Genesis'
     */
    readonly genesis: $PropType['string'];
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
     *   display name: 'PolicyDigest'
     */
    readonly policyDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StateLine'
     */
    readonly stateLine: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Threshold'
     */
    readonly threshold: $PropType['integer'] | undefined;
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
    description: 'One agent keyset, identified by its independently pinned genesis digest. `stateLine` is the native kagi.keyset.state.v1 line.';
    displayName: 'Kagi Key Set';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      epochs: $ObjectMetadata.Link<KagiEpoch, true>;
      revocations: $ObjectMetadata.Link<KagiRevocation, true>;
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
       *   display name: 'Epoch'
       */
      epoch: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Genesis'
       */
      genesis: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'PolicyDigest'
       */
      policyDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StateLine'
       */
      stateLine: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Threshold'
       */
      threshold: $PropertyDef<'integer', 'nullable', 'single'>;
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
