import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace KagiDelegatePolicy {
  export type PropertyKeys =
    'audience' | 'delegate' | 'maxTtlMs' | 'policyDigest' | 'policyLine' | 'purpose' | 'role' | 'scope';

  export interface Links {
    readonly signingRequests: KagiSigningRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Audience'
     */
    readonly audience: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Delegate'
     */
    readonly delegate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxTtlMs'
     */
    readonly maxTtlMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyDigest'
     */
    readonly policyDigest: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyLine'
     */
    readonly policyLine: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Purpose'
     */
    readonly purpose: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Scope'
     */
    readonly scope: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KagiDelegatePolicy, KagiDelegatePolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiDelegatePolicy.Props = keyof KagiDelegatePolicy.Props,
  > = $Osdk.Instance<KagiDelegatePolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiDelegatePolicy.Props = keyof KagiDelegatePolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KagiDelegatePolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KagiDelegatePolicy';
  primaryKeyApiName: 'policyDigest';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KagiDelegatePolicy.ObjectSet;
    props: KagiDelegatePolicy.Props;
    linksType: KagiDelegatePolicy.Links;
    strictProps: KagiDelegatePolicy.StrictProps;
    requiredProps: 'policyDigest';
    apiName: 'KagiDelegatePolicy';
    description: 'A kagi.agent.policy.v1 line: one exact role, scope, audience, delegate, purpose and maximum TTL. `policyDigest` is what a keyset state pins.';
    displayName: 'Kagi Delegate Policy';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      signingRequests: $ObjectMetadata.Link<KagiSigningRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyDigest';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Audience'
       */
      audience: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Delegate'
       */
      delegate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxTtlMs'
       */
      maxTtlMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyDigest'
       */
      policyDigest: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyLine'
       */
      policyLine: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Purpose'
       */
      purpose: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Scope'
       */
      scope: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KagiDelegatePolicy';
    status: 'ACTIVE';
    titleProperty: 'purpose';
    type: 'object';
    visibility: undefined;
  };
}

export const KagiDelegatePolicy = {
  type: 'object',
  apiName: 'KagiDelegatePolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyDigest',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KagiDelegatePolicy',
  },
} satisfies KagiDelegatePolicy & { internalDoNotUseMetadata: { rid: string } } as KagiDelegatePolicy;
