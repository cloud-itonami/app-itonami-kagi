import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDelegatePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    policy: {
      description: 'The exact kagi.agent.policy.v1 line.';
      displayName: 'Policy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * kg-policy-problem. Record a policy line so a keyset state can pin its digest. Registration grants nothing by itself.
   */
  export interface Params {
    /**
     * The exact kagi.agent.policy.v1 line.
     */
    readonly policy: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * kg-policy-problem. Record a policy line so a keyset state can pin its digest. Registration grants nothing by itself.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDelegatePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDelegatePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * kg-policy-problem. Record a policy line so a keyset state can pin its digest. Registration grants nothing by itself.
 * @param {ActionParam.PrimitiveType<"string">} policy The exact kagi.agent.policy.v1 line.
 */
export interface registerDelegatePolicy extends ActionDefinition<registerDelegatePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDelegatePolicy';
    description: 'kg-policy-problem. Record a policy line so a keyset state can pin its digest. Registration grants nothing by itself.';
    displayName: 'Register delegate policy';
    modifiedEntities: {
      KagiDelegatePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDelegatePolicy.ParamsDefinition;
    rid: 'ri.action.register-delegate-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-delegate-policy';

    signatures: registerDelegatePolicy.Signatures;
  };
  apiName: 'registerDelegatePolicy';
  type: 'action';
  unsanitizedApiName: 'register-delegate-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDelegatePolicy: registerDelegatePolicy = {
  apiName: 'registerDelegatePolicy',
  type: 'action',
  unsanitizedApiName: 'register-delegate-policy',
  osdkMetadata: $osdkMetadata,
};
