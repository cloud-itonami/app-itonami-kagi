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
    authorProof: {
      description: 'Ed25519 possession proof over kagi.keyset.author.v1 + event for genesis/rotate/recover; all zero for revoke/govern.';
      displayName: 'Author proof';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    event: {
      description: 'The exact kagi.keyset.event.v1 line.';
      displayName: 'Event';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    managementSignatures: {
      description: 'Three 128-hex Ed25519 slots over kagi.keyset.manage.v1 + event; all-zero for an absent slot.';
      displayName: 'Management signatures';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trustedGenesis: {
      description: "The independently pinned SHA-256 of the genesis event (operator/installer input). Must match the keyset's pin after genesis.";
      displayName: 'Trusted genesis pin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * kg-keyset-problem / kg-apply. Admit a genesis, rotate, recover or govern event on the host's current state of that keyset. Refused events change nothing.
   */
  export interface Params {
    /**
     * Ed25519 possession proof over kagi.keyset.author.v1 + event for genesis/rotate/recover; all zero for revoke/govern.
     */
    readonly authorProof: ActionParam.PrimitiveType<'string'>;
    /**
     * The exact kagi.keyset.event.v1 line.
     */
    readonly event: ActionParam.PrimitiveType<'string'>;
    /**
     * Three 128-hex Ed25519 slots over kagi.keyset.manage.v1 + event; all-zero for an absent slot.
     */
    readonly managementSignatures: ActionParam.PrimitiveType<'string'>;
    /**
     * The independently pinned SHA-256 of the genesis event (operator/installer input). Must match the keyset's pin after genesis.
     */
    readonly trustedGenesis: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * kg-keyset-problem / kg-apply. Admit a genesis, rotate, recover or govern event on the host's current state of that keyset. Refused events change nothing.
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
 * kg-keyset-problem / kg-apply. Admit a genesis, rotate, recover or govern event on the host's current state of that keyset. Refused events change nothing.
 * @param {ActionParam.PrimitiveType<"string">} authorProof Ed25519 possession proof over kagi.keyset.author.v1 + event for genesis/rotate/recover; all zero for revoke/govern.
 * @param {ActionParam.PrimitiveType<"string">} event The exact kagi.keyset.event.v1 line.
 * @param {ActionParam.PrimitiveType<"string">} managementSignatures Three 128-hex Ed25519 slots over kagi.keyset.manage.v1 + event; all-zero for an absent slot.
 * @param {ActionParam.PrimitiveType<"string">} trustedGenesis The independently pinned SHA-256 of the genesis event (operator/installer input). Must match the keyset's pin after genesis.
 */
export interface admitKeysetEvent extends ActionDefinition<admitKeysetEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitKeysetEvent';
    description: "kg-keyset-problem / kg-apply. Admit a genesis, rotate, recover or govern event on the host's current state of that keyset. Refused events change nothing.";
    displayName: 'Admit keyset event';
    modifiedEntities: {
      KagiKeySet: {
        created: true;
        modified: false;
      };
      KagiEpoch: {
        created: true;
        modified: false;
      };
      KagiManagementSlot: {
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
