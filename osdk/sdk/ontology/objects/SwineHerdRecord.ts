import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmFacility } from './FarmFacility.js';
import type { FarrowingEvent } from './FarrowingEvent.js';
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

export namespace SwineHerdRecord {
  export type PropertyKeys =
    | 'breedMix'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'farrowingEventId'
    | 'governanceStatus'
    | 'herdRecordId'
    | 'lastUpdated'
    | 'populationCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly herdRecord: $SingleLinkAccessor<FarrowingEvent>;
    readonly herdRecords: FarmFacility.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BreedMix'
     */
    readonly breedMix: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FarrowingEventId'
     */
    readonly farrowingEventId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HerdRecordId'
     */
    readonly herdRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PopulationCount'
     */
    readonly populationCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SwineHerdRecord, SwineHerdRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SwineHerdRecord.Props = keyof SwineHerdRecord.Props,
  > = $Osdk.Instance<SwineHerdRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SwineHerdRecord.Props = keyof SwineHerdRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SwineHerdRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SwineHerdRecord';
  primaryKeyApiName: 'herdRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SwineHerdRecord.ObjectSet;
    props: SwineHerdRecord.Props;
    linksType: SwineHerdRecord.Links;
    strictProps: SwineHerdRecord.StrictProps;
    requiredProps: 'herdRecordId';
    apiName: 'SwineHerdRecord';
    description: 'A logged record of a swine herd at a farm facility, including population counts, breed mix, and production metrics.';
    displayName: 'Swine Herd Record';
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
      herdRecord: $ObjectMetadata.Link<FarrowingEvent, false>;
      herdRecords: $ObjectMetadata.Link<FarmFacility, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'herdRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BreedMix'
       */
      breedMix: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FarrowingEventId'
       */
      farrowingEventId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdRecordId'
       */
      herdRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PopulationCount'
       */
      populationCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SwineHerdRecord';
    status: 'ACTIVE';
    titleProperty: 'herdRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const SwineHerdRecord = {
  type: 'object',
  apiName: 'SwineHerdRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'herdRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SwineHerdRecord',
  },
} satisfies SwineHerdRecord & { internalDoNotUseMetadata: { rid: string } } as SwineHerdRecord;
