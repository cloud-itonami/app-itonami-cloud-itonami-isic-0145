import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProcurementRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderTimestamp: {
      displayName: 'OrderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityOrdered: {
      displayName: 'QuantityOrdered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    supplyCategory: {
      displayName: 'SupplyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCostYen: {
      displayName: 'UnitCostYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Submit a supply procurement request for governor review before approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly procurementId: ActionParam.PrimitiveType<'string'>;

    readonly quantityOrdered: ActionParam.PrimitiveType<'integer'>;

    readonly supplyCategory: ActionParam.PrimitiveType<'string'>;

    readonly unitCostYen: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a supply procurement request for governor review before approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProcurementRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProcurementRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a supply procurement request for governor review before approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} procurementId
 * @param {ActionParam.PrimitiveType<"integer">} quantityOrdered
 * @param {ActionParam.PrimitiveType<"string">} supplyCategory
 * @param {ActionParam.PrimitiveType<"double">} unitCostYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProcurementRequest extends ActionDefinition<submitProcurementRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProcurementRequest';
    description: 'Submit a supply procurement request for governor review before approval.';
    displayName: 'Submit Procurement Request';
    modifiedEntities: {
      SupplyProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProcurementRequest.ParamsDefinition;
    rid: 'ri.action.submit-procurement-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-procurement-request';

    signatures: submitProcurementRequest.Signatures;
  };
  apiName: 'submitProcurementRequest';
  type: 'action';
  unsanitizedApiName: 'submit-procurement-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProcurementRequest: submitProcurementRequest = {
  apiName: 'submitProcurementRequest',
  type: 'action',
  unsanitizedApiName: 'submit-procurement-request',
  osdkMetadata: $osdkMetadata,
};
