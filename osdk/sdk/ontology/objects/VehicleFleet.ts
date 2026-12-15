import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TransitRoute } from './TransitRoute.js';
import type { MaintenanceOrder } from './MaintenanceOrder.js';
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

export namespace VehicleFleet {
  export type PropertyKeys =
    | 'avgCapacity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fleetId'
    | 'fleetName'
    | 'governanceStatus'
    | 'lastInspection'
    | 'maintenanceDue'
    | 'operationalVehicles'
    | 'orderId'
    | 'routeId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleCount';

  export interface Links {
    readonly fleetMaintained: $SingleLinkAccessor<MaintenanceOrder>;
    readonly routesServed: $SingleLinkAccessor<TransitRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvgCapacity'
     */
    readonly avgCapacity: $PropType['double'] | undefined;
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
     *   display name: 'FleetId'
     */
    readonly fleetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FleetName'
     */
    readonly fleetName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspection'
     */
    readonly lastInspection: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceDue'
     */
    readonly maintenanceDue: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalVehicles'
     */
    readonly operationalVehicles: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VehicleCount'
     */
    readonly vehicleCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VehicleFleet, VehicleFleet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleFleet.Props = keyof VehicleFleet.Props,
  > = $Osdk.Instance<VehicleFleet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleFleet.Props = keyof VehicleFleet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VehicleFleet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VehicleFleet';
  primaryKeyApiName: 'fleetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VehicleFleet.ObjectSet;
    props: VehicleFleet.Props;
    linksType: VehicleFleet.Links;
    strictProps: VehicleFleet.StrictProps;
    requiredProps: 'fleetId';
    apiName: 'VehicleFleet';
    description: 'A group of transit vehicles assigned to routes, tracked for maintenance status, capacity, and operational readiness.';
    displayName: 'Vehicle Fleet';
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
      fleetMaintained: $ObjectMetadata.Link<MaintenanceOrder, false>;
      routesServed: $ObjectMetadata.Link<TransitRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fleetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvgCapacity'
       */
      avgCapacity: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FleetId'
       */
      fleetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FleetName'
       */
      fleetName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspection'
       */
      lastInspection: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceDue'
       */
      maintenanceDue: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalVehicles'
       */
      operationalVehicles: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VehicleCount'
       */
      vehicleCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.VehicleFleet';
    status: 'ACTIVE';
    titleProperty: 'fleetId';
    type: 'object';
    visibility: undefined;
  };
}

export const VehicleFleet = {
  type: 'object',
  apiName: 'VehicleFleet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fleetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VehicleFleet',
  },
} satisfies VehicleFleet & { internalDoNotUseMetadata: { rid: string } } as VehicleFleet;
