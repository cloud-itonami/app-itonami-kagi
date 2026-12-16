import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitKeysetEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    epochNumber: {
      displayName: 'EpochNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    eventType: {
      displayName: 'EventType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    genesis: {
      displayName: 'Genesis';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parentHead: {
      displayName: 'ParentHead';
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
    signature: {
      displayName: 'Signature';
      multiplicity: false;
      nullable: true;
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
    writerFence: {
      displayName: 'WriterFence';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Admit a new keyset event (genesis, rotate, revoke, recover, or govern) into the immutable event chain, verifying parent head, writer fence, and replay sequence against host-provide
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly epochNumber: ActionParam.PrimitiveType<'integer'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genesis?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly head: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly parentHead: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signature?: ActionParam.PrimitiveType<'string'> | null;

    readonly timestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly writerFence?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Admit a new keyset event (genesis, rotate, revoke, recover, or govern) into the immutable event chain, verifying parent head, writer fence, and replay sequence against host-provide
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitKeysetEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitKeysetEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Admit a new keyset event (genesis, rotate, revoke, recover, or govern) into the immutable event chain, verifying parent head, writer fence, and replay sequence against host-provide
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} epochNumber
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [genesis]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} head
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} parentHead
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [signature]
 * @param {ActionParam.PrimitiveType<"timestamp">} [timestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [writerFence]
 */
export interface admitKeysetEvent extends ActionDefinition<admitKeysetEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitKeysetEvent';
    description: 'Admit a new keyset event (genesis, rotate, revoke, recover, or govern) into the immutable event chain, verifying parent head, writer fence, and replay sequence against host-provide';
    displayName: 'Admit Keyset Event';
    modifiedEntities: {
      KagiEpoch: {
        created: true;
        modified: false;
      };
    };
    parameters: admitKeysetEvent.ParamsDefinition;
    rid: 'ri.action.admit-keyset-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-keyset-event';

    signatures: admitKeysetEvent.Signatures;
  };
  apiName: 'admitKeysetEvent';
  type: 'action';
  unsanitizedApiName: 'admit-keyset-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitKeysetEvent: admitKeysetEvent = {
  apiName: 'admitKeysetEvent',
  type: 'action',
  unsanitizedApiName: 'admit-keyset-event',
  osdkMetadata: $osdkMetadata,
};
