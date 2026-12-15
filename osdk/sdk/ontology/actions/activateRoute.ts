import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageArea: {
      displayName: 'CoverageArea';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driverId: {
      displayName: 'DriverId';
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
    frequencyPerHour: {
      displayName: 'FrequencyPerHour';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeMode: {
      displayName: 'RouteMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeName: {
      displayName: 'RouteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tripId: {
      displayName: 'TripId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Set a transit route to active service status, enabling trip dispatch and scheduling.
   */
  export interface Params {
    readonly coverageArea: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frequencyPerHour?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly routeMode: ActionParam.PrimitiveType<'string'>;

    readonly routeName: ActionParam.PrimitiveType<'string'>;

    readonly tripId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a transit route to active service status, enabling trip dispatch and scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a transit route to active service status, enabling trip dispatch and scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coverageArea
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [driverId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [frequencyPerHour]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [incidentId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"string">} routeMode
 * @param {ActionParam.PrimitiveType<"string">} routeName
 * @param {ActionParam.PrimitiveType<"string">} [tripId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRoute extends ActionDefinition<activateRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRoute';
    description: 'Set a transit route to active service status, enabling trip dispatch and scheduling.';
    displayName: 'Activate Route';
    modifiedEntities: {
      TransitRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRoute.ParamsDefinition;
    rid: 'ri.action.activate-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-route';

    signatures: activateRoute.Signatures;
  };
  apiName: 'activateRoute';
  type: 'action';
  unsanitizedApiName: 'activate-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRoute: activateRoute = {
  apiName: 'activateRoute',
  type: 'action',
  unsanitizedApiName: 'activate-route',
  osdkMetadata: $osdkMetadata,
};
