import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeKeyset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    head: {
      displayName: 'Head';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reason: {
      displayName: 'Reason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revocationId: {
      displayName: 'RevocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetId: {
      displayName: 'TargetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetType: {
      displayName: 'TargetType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    timestamp: {
      displayName: 'Timestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create an explicit revocation event targeting a keyset, requiring threshold guardian confirmation before taking effect.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly head?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly reason: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revocationId: ActionParam.PrimitiveType<'string'>;

    readonly targetId: ActionParam.PrimitiveType<'string'>;

    readonly targetType: ActionParam.PrimitiveType<'string'>;

    readonly timestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create an explicit revocation event targeting a keyset, requiring threshold guardian confirmation before taking effect.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeKeyset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeKeyset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create an explicit revocation event targeting a keyset, requiring threshold guardian confirmation before taking effect.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [head]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} reason
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} revocationId
 * @param {ActionParam.PrimitiveType<"string">} targetId
 * @param {ActionParam.PrimitiveType<"string">} targetType
 * @param {ActionParam.PrimitiveType<"timestamp">} [timestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeKeyset extends ActionDefinition<revokeKeyset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeKeyset';
    description: 'Create an explicit revocation event targeting a keyset, requiring threshold guardian confirmation before taking effect.';
    displayName: 'Revoke Keyset';
    modifiedEntities: {
      KagiRevocation: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeKeyset.ParamsDefinition;
    rid: 'ri.action.revoke-keyset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-keyset';

    signatures: revokeKeyset.Signatures;
  };
  apiName: 'revokeKeyset';
  type: 'action';
  unsanitizedApiName: 'revoke-keyset';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeKeyset: revokeKeyset = {
  apiName: 'revokeKeyset',
  type: 'action',
  unsanitizedApiName: 'revoke-keyset',
  osdkMetadata: $osdkMetadata,
};
