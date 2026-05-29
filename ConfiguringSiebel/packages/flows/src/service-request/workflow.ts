import type { ServiceRequest, ServiceRequestStatus } from '../../../domain/src/index';
import { derivePriorityCode, deriveSlaTargetAt } from '../../../domain/src/index';

const allowedTransitions: Record<ServiceRequestStatus, ServiceRequestStatus[]> = {
  draft: ['submitted'],
  submitted: ['triaged'],
  triaged: ['routed', 'in_progress'],
  routed: ['in_progress'],
  in_progress: ['pending_customer', 'resolved'],
  pending_customer: ['in_progress', 'resolved'],
  resolved: ['closed', 'reopened'],
  closed: ['reopened'],
  reopened: ['triaged', 'in_progress']
};

export const canTransition = (current: ServiceRequestStatus, next: ServiceRequestStatus) => {
  return allowedTransitions[current].includes(next);
};

export const routeRequest = (request: ServiceRequest, queue: string): ServiceRequest => {
  if (!request.priorityCode) {
    request = {
      ...request,
      priorityCode: derivePriorityCode(request.severity, request.customerTier),
      slaTargetAt: deriveSlaTargetAt(request.createdAt, request.severity, request.customerTier)
    };
  }

  return {
    ...request,
    status: request.status === 'triaged' ? 'routed' : request.status,
    ownerQueue: queue,
    updatedAt: new Date().toISOString()
  };
};

export const resolveRequest = (request: ServiceRequest, resolutionSummary: string): ServiceRequest => ({
  ...request,
  status: 'resolved',
  resolutionSummary,
  updatedAt: new Date().toISOString()
});

export const closeRequest = (request: ServiceRequest): ServiceRequest => {
  if (!request.resolutionSummary?.trim()) {
    throw new Error('Resolution summary is required before closure');
  }

  return {
    ...request,
    status: 'closed',
    updatedAt: new Date().toISOString()
  };
};

export const reopenRequest = (request: ServiceRequest, reason: string): ServiceRequest => ({
  ...request,
  status: 'reopened',
  reopenReason: reason,
  updatedAt: new Date().toISOString()
});
