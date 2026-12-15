export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0145" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-014-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.swinefarmoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0145" as const;
export const ONTOLOGY_DISPLAY_NAME = "Swine Farm Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISIC Rev. 4 0145 swine/pig raising operations, covering herd records, farrowing, veterinary scheduling, supply procurement, and phase-gated decision flow." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/swine-farm-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SwineHerdRecord": "herdRecordId",
  "FarrowingEvent": "farrowingEventId",
  "VeterinaryAppointment": "appointmentId",
  "SupplyProcurement": "procurementId",
  "FarmFacility": "facilityId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "log-farrowing-event": {
    "objectType": "FarrowingEvent",
    "primaryKey": "farrowingEventId"
  },
  "schedule-vet-appointment": {
    "objectType": "VeterinaryAppointment",
    "primaryKey": "appointmentId"
  },
  "submit-procurement-request": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "register-farm-facility": {
    "objectType": "FarmFacility",
    "primaryKey": "facilityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
