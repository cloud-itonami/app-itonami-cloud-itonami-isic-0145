import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0145 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSwineHerdRecord = defineObject({
  apiName: "SwineHerdRecord",
  displayName: "Swine Herd Record",
  pluralDisplayName: "Swine Herd Records",
  description: "A logged record of a swine herd at a farm facility, including population counts, breed mix, and production metrics.",
  primaryKeyPropertyApiName: "herdRecordId",
  titlePropertyApiName: "herdRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    herdRecordId: str(),
    facilityId: str(),
    populationCount: int(),
    breedMix: str(),
    lastUpdated: ts(),
    farrowingEventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFarrowingEvent = defineObject({
  apiName: "FarrowingEvent",
  displayName: "Farrowing Event",
  pluralDisplayName: "Farrowing Events",
  description: "A logged farrowing (birthing) event for a sow, capturing litter size, birth weight, and survival data.",
  primaryKeyPropertyApiName: "farrowingEventId",
  titlePropertyApiName: "farrowingEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    farrowingEventId: str(),
    sowId: str(),
    litterSize: int(),
    averageBirthWeightKg: dbl(),
    survivalRate: dbl(),
    eventTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVeterinaryAppointment = defineObject({
  apiName: "VeterinaryAppointment",
  displayName: "Veterinary Appointment",
  pluralDisplayName: "Veterinary Appointments",
  description: "A scheduled or completed veterinary visit for a swine facility, tracking diagnosis, treatment, and follow-up.",
  primaryKeyPropertyApiName: "appointmentId",
  titlePropertyApiName: "appointmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appointmentId: str(),
    facilityId: str(),
    scheduledDate: ts(),
    diagnosisCode: str(),
    treatmentAdministered: bool(),
    followUpRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for feed, medicine, equipment, or other supplies consumed by the swine operation.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    supplyCategory: str(),
    quantityOrdered: int(),
    unitCostYen: dbl(),
    governorApproved: bool(),
    orderTimestamp: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFarmFacility = defineObject({
  apiName: "FarmFacility",
  displayName: "Farm Facility",
  pluralDisplayName: "Farm Facilitys",
  description: "A registered swine farm facility with operational parameters, capacity, and compliance status.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    capacityHead: int(),
    complianceStatus: str(),
    registeredAt: ts(),
    herdRecordId: str(),
    appointmentId: str(),
    procurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the SwineFarmOperationsGovernor, capturing approve, escalate, or hold outcomes.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    phaseGatePassed: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHerdBelongsToFacility = defineLink({
  apiName: "herdBelongsToFacility",
  one: {
    object: objSwineHerdRecord,
    metadata: {
      apiName: "herdRecords",
      displayName: "herdRecords",
      pluralDisplayName: "herdRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmFacility,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdRecordId",
});

export const linkFarrowingEventForHerd = defineLink({
  apiName: "farrowingEventForHerd",
  one: {
    object: objFarrowingEvent,
    metadata: {
      apiName: "farrowingEvents",
      displayName: "farrowingEvents",
      pluralDisplayName: "farrowingEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSwineHerdRecord,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "farrowingEventId",
});

export const linkAppointmentAtFacility = defineLink({
  apiName: "appointmentAtFacility",
  one: {
    object: objVeterinaryAppointment,
    metadata: {
      apiName: "appointments",
      displayName: "appointments",
      pluralDisplayName: "appointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmFacility,
    metadata: {
      apiName: "facilityRef3",
      displayName: "facilityRef3",
      pluralDisplayName: "facilityRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "appointmentId",
});

export const linkProcurementForFacility = defineLink({
  apiName: "procurementForFacility",
  one: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmFacility,
    metadata: {
      apiName: "facilityRef4",
      displayName: "facilityRef4",
      pluralDisplayName: "facilityRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procurementId",
});

export const linkDecisionGovernsProcurement = defineLink({
  apiName: "decisionGovernsProcurement",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedProcurements",
      displayName: "governedProcurements",
      pluralDisplayName: "governedProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionLogFarrowingEvent = defineCreateObjectAction({
  objectType: objFarrowingEvent,
  apiName: "log-farrowing-event",
  displayName: "Log Farrowing Event",
  description: "Record a new farrowing event for a sow within a herd, capturing litter size, birth weight, and survival metrics.",
  status: "active",
  parameterConfiguration: {
    farrowingEventId: reqStr(),
    sowId: reqStr(),
    litterSize: reqInt(),
    averageBirthWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVetAppointment = defineCreateObjectAction({
  objectType: objVeterinaryAppointment,
  apiName: "schedule-vet-appointment",
  displayName: "Schedule Veterinary Appointment",
  description: "Create a new veterinary appointment for a facility, setting the scheduled date and diagnosis context.",
  status: "active",
  parameterConfiguration: {
    appointmentId: reqStr(),
    facilityId: reqStr(),
    scheduledDate: reqTs(),
    diagnosisCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementRequest = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "submit-procurement-request",
  displayName: "Submit Procurement Request",
  description: "Submit a supply procurement request for governor review before approval.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    supplyCategory: reqStr(),
    quantityOrdered: reqInt(),
    unitCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterFarmFacility = defineCreateObjectAction({
  objectType: objFarmFacility,
  apiName: "register-farm-facility",
  displayName: "Register Farm Facility",
  description: "Register a new swine farm facility with capacity and compliance parameters.",
  status: "active",
  parameterConfiguration: {
    facilityId: reqStr(),
    facilityName: reqStr(),
    capacityHead: reqInt(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor decision (approve, escalate, or hold) with rationale and phase-gate outcome.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    phaseGatePassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
