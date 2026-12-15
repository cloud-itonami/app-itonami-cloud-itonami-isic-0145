import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SwineHerdRecord } from './SwineHerdRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FarrowingEvent {
  export type PropertyKeys =
    | 'averageBirthWeightKg'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventTimestamp'
    | 'executionMode'
    | 'farrowingEventId'
    | 'governanceStatus'
    | 'litterSize'
    | 'sowId'
    | 'survivalRate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly farrowingEvents: SwineHerdRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AverageBirthWeightKg'
     */
    readonly averageBirthWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventTimestamp'
     */
    readonly eventTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FarrowingEventId'
     */
    readonly farrowingEventId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LitterSize'
     */
    readonly litterSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SowId'
     */
    readonly sowId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurvivalRate'
     */
    readonly survivalRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FarrowingEvent, FarrowingEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FarrowingEvent.Props = keyof FarrowingEvent.Props,
  > = $Osdk.Instance<FarrowingEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FarrowingEvent.Props = keyof FarrowingEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FarrowingEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FarrowingEvent';
  primaryKeyApiName: 'farrowingEventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FarrowingEvent.ObjectSet;
    props: FarrowingEvent.Props;
    linksType: FarrowingEvent.Links;
    strictProps: FarrowingEvent.StrictProps;
    requiredProps: 'farrowingEventId';
    apiName: 'FarrowingEvent';
    description: 'A logged farrowing (birthing) event for a sow, capturing litter size, birth weight, and survival data.';
    displayName: 'Farrowing Event';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      farrowingEvents: $ObjectMetadata.Link<SwineHerdRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'farrowingEventId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AverageBirthWeightKg'
       */
      averageBirthWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventTimestamp'
       */
      eventTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FarrowingEventId'
       */
      farrowingEventId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LitterSize'
       */
      litterSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SowId'
       */
      sowId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurvivalRate'
       */
      survivalRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FarrowingEvent';
    status: 'ACTIVE';
    titleProperty: 'farrowingEventId';
    type: 'object';
    visibility: undefined;
  };
}

export const FarrowingEvent = {
  type: 'object',
  apiName: 'FarrowingEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'farrowingEventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FarrowingEvent',
  },
} satisfies FarrowingEvent & { internalDoNotUseMetadata: { rid: string } } as FarrowingEvent;
