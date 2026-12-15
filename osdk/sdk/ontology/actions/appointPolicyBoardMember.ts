import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appointPolicyBoardMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentDate: {
      displayName: 'AppointmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberNameJapanese: {
      displayName: 'MemberNameJapanese';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberNameRomaji: {
      displayName: 'MemberNameRomaji';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roleTitle: {
      displayName: 'RoleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termEndDate: {
      displayName: 'TermEndDate';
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
   * Registers a new Policy Board member with role, appointment date, and term end date.
   */
  export interface Params {
    readonly appointmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberNameJapanese: ActionParam.PrimitiveType<'string'>;

    readonly memberNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly roleTitle: ActionParam.PrimitiveType<'string'>;

    readonly termEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Policy Board member with role, appointment date, and term end date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appointPolicyBoardMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appointPolicyBoardMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Policy Board member with role, appointment date, and term end date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appointmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} memberNameJapanese
 * @param {ActionParam.PrimitiveType<"string">} memberNameRomaji
 * @param {ActionParam.PrimitiveType<"string">} roleTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [termEndDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appointPolicyBoardMember extends ActionDefinition<appointPolicyBoardMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appointPolicyBoardMember';
    description: 'Registers a new Policy Board member with role, appointment date, and term end date.';
    displayName: 'Appoint Policy Board Member';
    modifiedEntities: {
      PolicyBoardMember: {
        created: true;
        modified: false;
      };
    };
    parameters: appointPolicyBoardMember.ParamsDefinition;
    rid: 'ri.action.appoint-policy-board-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'appoint-policy-board-member';

    signatures: appointPolicyBoardMember.Signatures;
  };
  apiName: 'appointPolicyBoardMember';
  type: 'action';
  unsanitizedApiName: 'appoint-policy-board-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const appointPolicyBoardMember: appointPolicyBoardMember = {
  apiName: 'appointPolicyBoardMember',
  type: 'action',
  unsanitizedApiName: 'appoint-policy-board-member',
  osdkMetadata: $osdkMetadata,
};
