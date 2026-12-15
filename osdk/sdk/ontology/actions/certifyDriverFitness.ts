import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyDriverFitness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedRouteId: {
      displayName: 'AssignedRouteId';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    driverName: {
      displayName: 'DriverName';
      multiplicity: false;
      nullable: false;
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
    fitnessCertified: {
      displayName: 'FitnessCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseClass: {
      displayName: 'LicenseClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalTripsLogged: {
      displayName: 'TotalTripsLogged';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Update a driver's fitness certification status and record the certification timestamp.
   */
  export interface Params {
    readonly assignedRouteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverId: ActionParam.PrimitiveType<'string'>;

    readonly driverName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fitnessCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseClass: ActionParam.PrimitiveType<'string'>;

    readonly shiftStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalTripsLogged?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update a driver's fitness certification status and record the certification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyDriverFitness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyDriverFitness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update a driver's fitness certification status and record the certification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedRouteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} driverId
 * @param {ActionParam.PrimitiveType<"string">} driverName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} fitnessCertified
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftStart]
 * @param {ActionParam.PrimitiveType<"integer">} [totalTripsLogged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyDriverFitness extends ActionDefinition<certifyDriverFitness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyDriverFitness';
    description: "Update a driver's fitness certification status and record the certification timestamp.";
    displayName: 'Certify Driver Fitness';
    modifiedEntities: {
      DriverRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyDriverFitness.ParamsDefinition;
    rid: 'ri.action.certify-driver-fitness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-driver-fitness';

    signatures: certifyDriverFitness.Signatures;
  };
  apiName: 'certifyDriverFitness';
  type: 'action';
  unsanitizedApiName: 'certify-driver-fitness';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyDriverFitness: certifyDriverFitness = {
  apiName: 'certifyDriverFitness',
  type: 'action',
  unsanitizedApiName: 'certify-driver-fitness',
  osdkMetadata: $osdkMetadata,
};
