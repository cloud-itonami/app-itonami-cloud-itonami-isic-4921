import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchNewTrip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationStop: {
      displayName: 'DestinationStop';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    onTime: {
      displayName: 'OnTime';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originStop: {
      displayName: 'OriginStop';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    rideDurationMinutes: {
      displayName: 'RideDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tripId: {
      displayName: 'TripId';
      multiplicity: false;
      nullable: false;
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
   * Log a new passenger trip event with origin, destination, and ridership data for dispatch coordination.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationStop: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly onTime?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originStop: ActionParam.PrimitiveType<'string'>;

    readonly passengerCount: ActionParam.PrimitiveType<'integer'>;

    readonly rideDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tripId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new passenger trip event with origin, destination, and ridership data for dispatch coordination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchNewTrip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchNewTrip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new passenger trip event with origin, destination, and ridership data for dispatch coordination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationStop
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [onTime]
 * @param {ActionParam.PrimitiveType<"string">} originStop
 * @param {ActionParam.PrimitiveType<"integer">} passengerCount
 * @param {ActionParam.PrimitiveType<"integer">} [rideDurationMinutes]
 * @param {ActionParam.PrimitiveType<"string">} tripId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchNewTrip extends ActionDefinition<dispatchNewTrip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchNewTrip';
    description: 'Log a new passenger trip event with origin, destination, and ridership data for dispatch coordination.';
    displayName: 'Dispatch New Trip';
    modifiedEntities: {
      TripRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchNewTrip.ParamsDefinition;
    rid: 'ri.action.dispatch-new-trip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-new-trip';

    signatures: dispatchNewTrip.Signatures;
  };
  apiName: 'dispatchNewTrip';
  type: 'action';
  unsanitizedApiName: 'dispatch-new-trip';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchNewTrip: dispatchNewTrip = {
  apiName: 'dispatchNewTrip',
  type: 'action',
  unsanitizedApiName: 'dispatch-new-trip',
  osdkMetadata: $osdkMetadata,
};
