import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkSigningRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    delegateSignature: {
      description: "The delegate's 128-hex Ed25519 signature over the permit line.";
      displayName: 'Delegate signature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permit: {
      description: 'The exact kagi.agent.permit.v1 line.';
      displayName: 'Permit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * kg-permit-problem. Check a delegated permit against the keyset's verified state, its pinned policy and the host's clock, replay sequence, writer fence and parent head. Admission records the request and advances the sequence. It never signs.
   */
  export interface Params {
    /**
     * The delegate's 128-hex Ed25519 signature over the permit line.
     */
    readonly delegateSignature: ActionParam.PrimitiveType<'string'>;
    /**
     * The exact kagi.agent.permit.v1 line.
     */
    readonly permit: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * kg-permit-problem. Check a delegated permit against the keyset's verified state, its pinned policy and the host's clock, replay sequence, writer fence and parent head. Admission records the request and advances the sequence. It never signs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkSigningRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkSigningRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * kg-permit-problem. Check a delegated permit against the keyset's verified state, its pinned policy and the host's clock, replay sequence, writer fence and parent head. Admission records the request and advances the sequence. It never signs.
 * @param {ActionParam.PrimitiveType<"string">} delegateSignature The delegate's 128-hex Ed25519 signature over the permit line.
 * @param {ActionParam.PrimitiveType<"string">} permit The exact kagi.agent.permit.v1 line.
 */
export interface checkSigningRequest extends ActionDefinition<checkSigningRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkSigningRequest';
    description: "kg-permit-problem. Check a delegated permit against the keyset's verified state, its pinned policy and the host's clock, replay sequence, writer fence and parent head. Admission records the request and advances the sequence. It never signs.";
    displayName: 'Check signing request';
    modifiedEntities: {
      KagiSigningRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: checkSigningRequest.ParamsDefinition;
    rid: 'ri.action.check-signing-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-signing-request';

    signatures: checkSigningRequest.Signatures;
  };
  apiName: 'checkSigningRequest';
  type: 'action';
  unsanitizedApiName: 'check-signing-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkSigningRequest: checkSigningRequest = {
  apiName: 'checkSigningRequest',
  type: 'action',
  unsanitizedApiName: 'check-signing-request',
  osdkMetadata: $osdkMetadata,
};
