import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMonetaryPolicyDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionDate: {
      displayName: 'DecisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dissentCount: {
      displayName: 'DissentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    minutesReference: {
      displayName: 'MinutesReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nextReviewDate: {
      displayName: 'NextReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyRateTarget: {
      displayName: 'PolicyRateTarget';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unanimousVote: {
      displayName: 'UnanimousVote';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Records a Policy Board decision including vote tally, rate target, and minutes reference.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly dissentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly minutesReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly nextReviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyRateTarget: ActionParam.PrimitiveType<'double'>;

    readonly unanimousVote: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a Policy Board decision including vote tally, rate target, and minutes reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMonetaryPolicyDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMonetaryPolicyDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a Policy Board decision including vote tally, rate target, and minutes reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionDate
 * @param {ActionParam.PrimitiveType<"integer">} [dissentCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [minutesReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextReviewDate]
 * @param {ActionParam.PrimitiveType<"double">} policyRateTarget
 * @param {ActionParam.PrimitiveType<"boolean">} unanimousVote
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMonetaryPolicyDecision extends ActionDefinition<recordMonetaryPolicyDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMonetaryPolicyDecision';
    description: 'Records a Policy Board decision including vote tally, rate target, and minutes reference.';
    displayName: 'Record Monetary Policy Decision';
    modifiedEntities: {
      MonetaryPolicyDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMonetaryPolicyDecision.ParamsDefinition;
    rid: 'ri.action.record-monetary-policy-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-monetary-policy-decision';

    signatures: recordMonetaryPolicyDecision.Signatures;
  };
  apiName: 'recordMonetaryPolicyDecision';
  type: 'action';
  unsanitizedApiName: 'record-monetary-policy-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMonetaryPolicyDecision: recordMonetaryPolicyDecision = {
  apiName: 'recordMonetaryPolicyDecision',
  type: 'action',
  unsanitizedApiName: 'record-monetary-policy-decision',
  osdkMetadata: $osdkMetadata,
};
