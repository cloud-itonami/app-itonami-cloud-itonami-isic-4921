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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4921 under ADR-2608130100 and ADR-0093.",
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

export const objTransitRoute = defineObject({
  apiName: "TransitRoute",
  displayName: "Transit Route",
  pluralDisplayName: "Transit Routes",
  description: "A scheduled passenger transit route (city bus, tram, light rail, or taxi corridor) with defined stops, frequency, and coverage area.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    routeMode: str(),
    coverageArea: str(),
    frequencyPerHour: int(),
    isActive: bool(),
    lastModified: ts(),
    tripId: str(),
    driverId: str(),
    incidentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleFleet = defineObject({
  apiName: "VehicleFleet",
  displayName: "Vehicle Fleet",
  pluralDisplayName: "Vehicle Fleets",
  description: "A group of transit vehicles assigned to routes, tracked for maintenance status, capacity, and operational readiness.",
  primaryKeyPropertyApiName: "fleetId",
  titlePropertyApiName: "fleetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fleetId: str(),
    fleetName: str(),
    vehicleCount: int(),
    operationalVehicles: int(),
    avgCapacity: dbl(),
    maintenanceDue: bool(),
    lastInspection: ts(),
    routeId: str(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTripRecord = defineObject({
  apiName: "TripRecord",
  displayName: "Trip Record",
  pluralDisplayName: "Trip Records",
  description: "An individual passenger trip event logged with ridership data, origin/destination, and dispatch timing.",
  primaryKeyPropertyApiName: "tripId",
  titlePropertyApiName: "tripId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tripId: str(),
    originStop: str(),
    destinationStop: str(),
    passengerCount: int(),
    rideDurationMinutes: int(),
    onTime: bool(),
    dispatchTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentReport = defineObject({
  apiName: "IncidentReport",
  displayName: "Incident Report",
  pluralDisplayName: "Incident Reports",
  description: "A logged transit incident including vehicle defects, driver fitness concerns, route hazards, or safety events.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentType: str(),
    severityLevel: int(),
    affectedRouteId: str(),
    reportedBy: str(),
    isResolved: bool(),
    reportedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverRoster = defineObject({
  apiName: "DriverRoster",
  displayName: "Driver Roster",
  pluralDisplayName: "Driver Rosters",
  description: "A personnel record for transit drivers including fitness certification, route assignment, and shift scheduling.",
  primaryKeyPropertyApiName: "driverId",
  titlePropertyApiName: "driverId",
  implementsInterfaces: interfaceMapping,
  properties: {
    driverId: str(),
    driverName: str(),
    licenseClass: str(),
    fitnessCertified: bool(),
    assignedRouteId: str(),
    shiftStart: ts(),
    totalTripsLogged: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A fleet maintenance procurement or work order tracking vehicle repair, parts procurement, and service scheduling.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    vehicleId: str(),
    maintenanceType: str(),
    estimatedCost: dbl(),
    priority: int(),
    isCompleted: bool(),
    scheduledDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteAssignedVehicles = defineLink({
  apiName: "routeAssignedVehicles",
  one: {
    object: objTransitRoute,
    metadata: {
      apiName: "assignedFleets",
      displayName: "assignedFleets",
      pluralDisplayName: "assignedFleets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleFleet,
    metadata: {
      apiName: "routesServed",
      displayName: "routesServed",
      pluralDisplayName: "routesServed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkTripOnRoute = defineLink({
  apiName: "tripOnRoute",
  one: {
    object: objTripRecord,
    metadata: {
      apiName: "tripsOnRoute",
      displayName: "tripsOnRoute",
      pluralDisplayName: "tripsOnRoute",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransitRoute,
    metadata: {
      apiName: "tripRecord",
      displayName: "tripRecord",
      pluralDisplayName: "tripRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tripId",
});

export const linkDriverAssignedToRoute = defineLink({
  apiName: "driverAssignedToRoute",
  one: {
    object: objDriverRoster,
    metadata: {
      apiName: "routesAssigned",
      displayName: "routesAssigned",
      pluralDisplayName: "routesAssigned",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransitRoute,
    metadata: {
      apiName: "driversOnRoute",
      displayName: "driversOnRoute",
      pluralDisplayName: "driversOnRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "driverId",
});

export const linkIncidentAffectsRoute = defineLink({
  apiName: "incidentAffectsRoute",
  one: {
    object: objIncidentReport,
    metadata: {
      apiName: "incidentsOnRoute",
      displayName: "incidentsOnRoute",
      pluralDisplayName: "incidentsOnRoute",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransitRoute,
    metadata: {
      apiName: "incidentReport",
      displayName: "incidentReport",
      pluralDisplayName: "incidentReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "incidentId",
});

export const linkMaintenanceForFleet = defineLink({
  apiName: "maintenanceForFleet",
  one: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleFleet,
    metadata: {
      apiName: "fleetMaintained",
      displayName: "fleetMaintained",
      pluralDisplayName: "fleetMaintained",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const actionDispatchNewTrip = defineCreateObjectAction({
  objectType: objTripRecord,
  apiName: "dispatch-new-trip",
  displayName: "Dispatch New Trip",
  description: "Log a new passenger trip event with origin, destination, and ridership data for dispatch coordination.",
  status: "active",
  parameterConfiguration: {
    tripId: reqStr(),
    originStop: reqStr(),
    destinationStop: reqStr(),
    passengerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagVehicleDefect = defineCreateObjectAction({
  objectType: objIncidentReport,
  apiName: "flag-vehicle-defect",
  displayName: "Flag Vehicle Defect",
  description: "Create an incident report for a vehicle defect or mechanical concern requiring fleet attention.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severityLevel: reqInt(),
    affectedRouteId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyDriverFitness = defineCreateObjectAction({
  objectType: objDriverRoster,
  apiName: "certify-driver-fitness",
  displayName: "Certify Driver Fitness",
  description: "Update a driver's fitness certification status and record the certification timestamp.",
  status: "active",
  parameterConfiguration: {
    driverId: reqStr(),
    driverName: reqStr(),
    licenseClass: reqStr(),
    fitnessCertified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Create a new maintenance order for a vehicle with type, priority, and scheduled service date.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    vehicleId: reqStr(),
    maintenanceType: reqStr(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRoute = defineCreateObjectAction({
  objectType: objTransitRoute,
  apiName: "activate-route",
  displayName: "Activate Route",
  description: "Set a transit route to active service status, enabling trip dispatch and scheduling.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    routeMode: reqStr(),
    coverageArea: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
