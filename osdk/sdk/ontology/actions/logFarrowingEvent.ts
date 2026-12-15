import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFarrowingEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    averageBirthWeightKg: {
      displayName: 'AverageBirthWeightKg';
      multiplicity: false;
      nullable: false;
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    farrowingEventId: {
      displayName: 'FarrowingEventId';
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
    litterSize: {
      displayName: 'LitterSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sowId: {
      displayName: 'SowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    survivalRate: {
      displayName: 'SurvivalRate';
      multiplicity: false;
      nullable: true;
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
   * Record a new farrowing event for a sow within a herd, capturing litter size, birth weight, and survival metrics.
   */
  export interface Params {
    readonly averageBirthWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly farrowingEventId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly litterSize: ActionParam.PrimitiveType<'integer'>;

    readonly sowId: ActionParam.PrimitiveType<'string'>;

    readonly survivalRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new farrowing event for a sow within a herd, capturing litter size, birth weight, and survival metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFarrowingEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFarrowingEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new farrowing event for a sow within a herd, capturing litter size, birth weight, and survival metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} averageBirthWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [eventTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} farrowingEventId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} litterSize
 * @param {ActionParam.PrimitiveType<"string">} sowId
 * @param {ActionParam.PrimitiveType<"double">} [survivalRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logFarrowingEvent extends ActionDefinition<logFarrowingEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFarrowingEvent';
    description: 'Record a new farrowing event for a sow within a herd, capturing litter size, birth weight, and survival metrics.';
    displayName: 'Log Farrowing Event';
    modifiedEntities: {
      FarrowingEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: logFarrowingEvent.ParamsDefinition;
    rid: 'ri.action.log-farrowing-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-farrowing-event';

    signatures: logFarrowingEvent.Signatures;
  };
  apiName: 'logFarrowingEvent';
  type: 'action';
  unsanitizedApiName: 'log-farrowing-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFarrowingEvent: logFarrowingEvent = {
  apiName: 'logFarrowingEvent',
  type: 'action',
  unsanitizedApiName: 'log-farrowing-event',
  osdkMetadata: $osdkMetadata,
};
