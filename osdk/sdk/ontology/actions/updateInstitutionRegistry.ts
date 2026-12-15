import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateInstitutionRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capitalAmount: {
      displayName: 'CapitalAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    institutionNameJapanese: {
      displayName: 'InstitutionNameJapanese';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    institutionNameRomaji: {
      displayName: 'InstitutionNameRomaji';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDesignatedSystemicallyImportant: {
      displayName: 'IsDesignatedSystemicallyImportant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Updates capital amount, license status, or systemic importance designation for a registered financial institution.
   */
  export interface Params {
    readonly capitalAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionNameJapanese: ActionParam.PrimitiveType<'string'>;

    readonly institutionNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly isDesignatedSystemicallyImportant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates capital amount, license status, or systemic importance designation for a registered financial institution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateInstitutionRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateInstitutionRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates capital amount, license status, or systemic importance designation for a registered financial institution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [capitalAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} institutionNameJapanese
 * @param {ActionParam.PrimitiveType<"string">} institutionNameRomaji
 * @param {ActionParam.PrimitiveType<"boolean">} [isDesignatedSystemicallyImportant]
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateInstitutionRegistry extends ActionDefinition<updateInstitutionRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateInstitutionRegistry';
    description: 'Updates capital amount, license status, or systemic importance designation for a registered financial institution.';
    displayName: 'Update Institution Registry';
    modifiedEntities: {
      FinancialInstitutionRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateInstitutionRegistry.ParamsDefinition;
    rid: 'ri.action.update-institution-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-institution-registry';

    signatures: updateInstitutionRegistry.Signatures;
  };
  apiName: 'updateInstitutionRegistry';
  type: 'action';
  unsanitizedApiName: 'update-institution-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateInstitutionRegistry: updateInstitutionRegistry = {
  apiName: 'updateInstitutionRegistry',
  type: 'action',
  unsanitizedApiName: 'update-institution-registry',
  osdkMetadata: $osdkMetadata,
};
