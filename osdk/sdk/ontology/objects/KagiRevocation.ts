import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KagiKeySet } from './KagiKeySet.js';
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

export namespace KagiRevocation {
  export type PropertyKeys = 'author' | 'epoch' | 'genesis' | 'head';

  export interface Links {
    readonly keySet: $SingleLinkAccessor<KagiKeySet>;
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
    readonly genesis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Head'
     */
    readonly head: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KagiRevocation, KagiRevocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiRevocation.Props = keyof KagiRevocation.Props,
  > = $Osdk.Instance<KagiRevocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiRevocation.Props = keyof KagiRevocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KagiRevocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KagiRevocation';
  primaryKeyApiName: 'head';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KagiRevocation.ObjectSet;
    props: KagiRevocation.Props;
    linksType: KagiRevocation.Links;
    strictProps: KagiRevocation.StrictProps;
    requiredProps: 'head';
    apiName: 'KagiRevocation';
    description: 'An admitted revoke event. A revoked keyset signs nothing until a recover event with a different author is admitted.';
    displayName: 'Kagi Revocation';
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
       *   display name: 'Genesis'
       */
      genesis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Head'
       */
      head: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.KagiRevocation';
    status: 'ACTIVE';
    titleProperty: 'head';
    type: 'object';
    visibility: undefined;
  };
}

export const KagiRevocation = {
  type: 'object',
  apiName: 'KagiRevocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'head',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KagiRevocation',
  },
} satisfies KagiRevocation & { internalDoNotUseMetadata: { rid: string } } as KagiRevocation;
