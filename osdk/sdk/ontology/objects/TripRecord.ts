import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TransitRoute } from './TransitRoute.js';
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

export namespace TripRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'destinationStop'
    | 'dispatchTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'onTime'
    | 'originStop'
    | 'passengerCount'
    | 'rideDurationMinutes'
    | 'tripId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly tripsOnRoute: TransitRoute.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationStop'
     */
    readonly destinationStop: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchTimestamp'
     */
    readonly dispatchTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OnTime'
     */
    readonly onTime: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginStop'
     */
    readonly originStop: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassengerCount'
     */
    readonly passengerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RideDurationMinutes'
     */
    readonly rideDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TripId'
     */
    readonly tripId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<TripRecord, TripRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TripRecord.Props = keyof TripRecord.Props,
  > = $Osdk.Instance<TripRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TripRecord.Props = keyof TripRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TripRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TripRecord';
  primaryKeyApiName: 'tripId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TripRecord.ObjectSet;
    props: TripRecord.Props;
    linksType: TripRecord.Links;
    strictProps: TripRecord.StrictProps;
    requiredProps: 'tripId';
    apiName: 'TripRecord';
    description: 'An individual passenger trip event logged with ridership data, origin/destination, and dispatch timing.';
    displayName: 'Trip Record';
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
      tripsOnRoute: $ObjectMetadata.Link<TransitRoute, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tripId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationStop'
       */
      destinationStop: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchTimestamp'
       */
      dispatchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OnTime'
       */
      onTime: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginStop'
       */
      originStop: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassengerCount'
       */
      passengerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RideDurationMinutes'
       */
      rideDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripId'
       */
      tripId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.TripRecord';
    status: 'ACTIVE';
    titleProperty: 'tripId';
    type: 'object';
    visibility: undefined;
  };
}

export const TripRecord = {
  type: 'object',
  apiName: 'TripRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tripId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TripRecord',
  },
} satisfies TripRecord & { internalDoNotUseMetadata: { rid: string } } as TripRecord;
