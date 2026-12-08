import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KagiEpoch } from './KagiEpoch.js';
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

export namespace KagiManagementSlot {
  export type PropertyKeys = 'active' | 'head' | 'publicKey' | 'slot' | 'slotKey';

  export interface Links {
    readonly epoch: $SingleLinkAccessor<KagiEpoch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Head'
     */
    readonly head: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicKey'
     */
    readonly publicKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Slot'
     */
    readonly slot: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotKey'
     */
    readonly slotKey: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KagiManagementSlot, KagiManagementSlot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiManagementSlot.Props = keyof KagiManagementSlot.Props,
  > = $Osdk.Instance<KagiManagementSlot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiManagementSlot.Props = keyof KagiManagementSlot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KagiManagementSlot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KagiManagementSlot';
  primaryKeyApiName: 'slotKey';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KagiManagementSlot.ObjectSet;
    props: KagiManagementSlot.Props;
    linksType: KagiManagementSlot.Links;
    strictProps: KagiManagementSlot.StrictProps;
    requiredProps: 'slotKey';
    apiName: 'KagiManagementSlot';
    description: 'One of the three guardian public-key slots an epoch sets. An unused slot is all zero. Individual multisignature, not threshold cryptography.';
    displayName: 'Kagi Management Slot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      epoch: $ObjectMetadata.Link<KagiEpoch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'slotKey';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Head'
       */
      head: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicKey'
       */
      publicKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Slot'
       */
      slot: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotKey'
       */
      slotKey: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.KagiManagementSlot';
    status: 'ACTIVE';
    titleProperty: 'slotKey';
    type: 'object';
    visibility: undefined;
  };
}

export const KagiManagementSlot = {
  type: 'object',
  apiName: 'KagiManagementSlot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'slotKey',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KagiManagementSlot',
  },
} satisfies KagiManagementSlot & { internalDoNotUseMetadata: { rid: string } } as KagiManagementSlot;
