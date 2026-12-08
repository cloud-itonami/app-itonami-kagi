import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KagiKeySet } from './KagiKeySet.js';
import type { KagiManagementSlot } from './KagiManagementSlot.js';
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

export namespace KagiEpoch {
  export type PropertyKeys =
    'author' | 'epoch' | 'eventLine' | 'genesis' | 'head' | 'operation' | 'parent' | 'policyDigest' | 'threshold';

  export interface Links {
    readonly keySet: $SingleLinkAccessor<KagiKeySet>;
    readonly managementSlots: KagiManagementSlot.ObjectSet;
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
     *   display name: 'EventLine'
     */
    readonly eventLine: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Genesis'
     */
    readonly genesis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Head'
     */
    readonly head: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Operation'
     */
    readonly operation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Parent'
     */
    readonly parent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyDigest'
     */
    readonly policyDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Threshold'
     */
    readonly threshold: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KagiEpoch, KagiEpoch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiEpoch.Props = keyof KagiEpoch.Props,
  > = $Osdk.Instance<KagiEpoch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiEpoch.Props = keyof KagiEpoch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KagiEpoch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KagiEpoch';
  primaryKeyApiName: 'head';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KagiEpoch.ObjectSet;
    props: KagiEpoch.Props;
    linksType: KagiEpoch.Links;
    strictProps: KagiEpoch.StrictProps;
    requiredProps: 'head';
    apiName: 'KagiEpoch';
    description: 'One admitted keyset event (genesis, rotate, revoke, recover or govern). `head` is the SHA-256 of the event line.';
    displayName: 'Kagi Epoch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      keySet: $ObjectMetadata.Link<KagiKeySet, false>;
      managementSlots: $ObjectMetadata.Link<KagiManagementSlot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'head';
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
       *   display name: 'EventLine'
       */
      eventLine: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Genesis'
       */
      genesis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Head'
       */
      head: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Operation'
       */
      operation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Parent'
       */
      parent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyDigest'
       */
      policyDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Threshold'
       */
      threshold: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.KagiEpoch';
    status: 'ACTIVE';
    titleProperty: 'operation';
    type: 'object';
    visibility: undefined;
  };
}

export const KagiEpoch = {
  type: 'object',
  apiName: 'KagiEpoch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'head',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KagiEpoch',
  },
} satisfies KagiEpoch & { internalDoNotUseMetadata: { rid: string } } as KagiEpoch;
