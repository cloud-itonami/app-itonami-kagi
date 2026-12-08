import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KagiKeySet } from './KagiKeySet.js';
import type { KagiDelegatePolicy } from './KagiDelegatePolicy.js';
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

export namespace KagiSigningRequest {
  export type PropertyKeys =
    | 'audience'
    | 'bodyDigest'
    | 'epoch'
    | 'expiresMs'
    | 'fence'
    | 'head'
    | 'issuedMs'
    | 'keysetGenesis'
    | 'parent'
    | 'permitDigest'
    | 'permitLine'
    | 'policyDigest'
    | 'purpose'
    | 'scope'
    | 'sequence';

  export interface Links {
    readonly keySet: $SingleLinkAccessor<KagiKeySet>;
    readonly policy: $SingleLinkAccessor<KagiDelegatePolicy>;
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
     *   display name: 'BodyDigest'
     */
    readonly bodyDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Epoch'
     */
    readonly epoch: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiresMs'
     */
    readonly expiresMs: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Fence'
     */
    readonly fence: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Head'
     */
    readonly head: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedMs'
     */
    readonly issuedMs: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KeysetGenesis'
     */
    readonly keysetGenesis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Parent'
     */
    readonly parent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitDigest'
     */
    readonly permitDigest: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PermitLine'
     */
    readonly permitLine: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyDigest'
     */
    readonly policyDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Purpose'
     */
    readonly purpose: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Scope'
     */
    readonly scope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sequence'
     */
    readonly sequence: $PropType['long'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KagiSigningRequest, KagiSigningRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiSigningRequest.Props = keyof KagiSigningRequest.Props,
  > = $Osdk.Instance<KagiSigningRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KagiSigningRequest.Props = keyof KagiSigningRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KagiSigningRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KagiSigningRequest';
  primaryKeyApiName: 'permitDigest';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KagiSigningRequest.ObjectSet;
    props: KagiSigningRequest.Props;
    linksType: KagiSigningRequest.Links;
    strictProps: KagiSigningRequest.StrictProps;
    requiredProps: 'permitDigest';
    apiName: 'KagiSigningRequest';
    description: 'A delegated permit the host checked and admitted (kg-permit-problem returned no problem). Admission advances the host replay sequence. It is not a signature: this ontology never signs.';
    displayName: 'Kagi Signing Request';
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
      policy: $ObjectMetadata.Link<KagiDelegatePolicy, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'permitDigest';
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
       *   display name: 'BodyDigest'
       */
      bodyDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Epoch'
       */
      epoch: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiresMs'
       */
      expiresMs: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Fence'
       */
      fence: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Head'
       */
      head: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedMs'
       */
      issuedMs: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KeysetGenesis'
       */
      keysetGenesis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Parent'
       */
      parent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitDigest'
       */
      permitDigest: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitLine'
       */
      permitLine: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyDigest'
       */
      policyDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Purpose'
       */
      purpose: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Scope'
       */
      scope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sequence'
       */
      sequence: $PropertyDef<'long', 'nullable', 'single'>;
    };
    rid: 'ri.KagiSigningRequest';
    status: 'ACTIVE';
    titleProperty: 'purpose';
    type: 'object';
    visibility: undefined;
  };
}

export const KagiSigningRequest = {
  type: 'object',
  apiName: 'KagiSigningRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'permitDigest',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KagiSigningRequest',
  },
} satisfies KagiSigningRequest & { internalDoNotUseMetadata: { rid: string } } as KagiSigningRequest;
