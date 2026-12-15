export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4921" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-492-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.urbantransitdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4921" as const;
export const ONTOLOGY_DISPLAY_NAME = "Urban Transit Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for urban and suburban passenger land transport dispatch coordination covering trip logging, vehicle scheduling, route management, fleet maintenance, and incident reporting for ISIC Rev.5 492" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/urban-transit-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TransitRoute": "routeId",
  "VehicleFleet": "fleetId",
  "TripRecord": "tripId",
  "IncidentReport": "incidentId",
  "DriverRoster": "driverId",
  "MaintenanceOrder": "orderId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-new-trip": {
    "objectType": "TripRecord",
    "primaryKey": "tripId"
  },
  "flag-vehicle-defect": {
    "objectType": "IncidentReport",
    "primaryKey": "incidentId"
  },
  "certify-driver-fitness": {
    "objectType": "DriverRoster",
    "primaryKey": "driverId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  },
  "activate-route": {
    "objectType": "TransitRoute",
    "primaryKey": "routeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
