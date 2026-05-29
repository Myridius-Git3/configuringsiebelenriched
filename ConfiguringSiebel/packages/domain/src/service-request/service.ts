import type { CustomerTier, ServiceRequest, ServiceRequestSeverity } from './types';

const priorityMap: Record<ServiceRequestSeverity, Record<CustomerTier, 'P1' | 'P2' | 'P3' | 'P4'>> = {
  critical: { strategic: 'P1', standard: 'P1', community: 'P2' },
  high: { strategic: 'P1', standard: 'P2', community: 'P2' },
  medium: { strategic: 'P2', standard: 'P3', community: 'P3' },
  low: { strategic: 'P3', standard: 'P4', community: 'P4' }
};

const slaHours: Record<ServiceRequestSeverity, Record<CustomerTier, number>> = {
  critical: { strategic: 4, standard: 6, community: 10 },
  high: { strategic: 12, standard: 18, community: 24 },
  medium: { strategic: 24, standard: 48, community: 72 },
  low: { strategic: 72, standard: 96, community: 120 }
};

export const derivePriorityCode = (severity: ServiceRequestSeverity, tier: CustomerTier) => {
  return priorityMap[severity][tier];
};

export const deriveSlaTargetAt = (createdAtIso: string, severity: ServiceRequestSeverity, tier: CustomerTier) => {
  const start = new Date(createdAtIso).getTime();
  const hours = slaHours[severity][tier];
  return new Date(start + hours * 60 * 60 * 1000).toISOString();
};

export const enrichRequest = (request: ServiceRequest): ServiceRequest => ({
  ...request,
  priorityCode: request.priorityCode ?? derivePriorityCode(request.severity, request.customerTier),
  slaTargetAt: request.slaTargetAt ?? deriveSlaTargetAt(request.createdAt, request.severity, request.customerTier)
});

export const summarizeQueue = (requests: ServiceRequest[]) => {
  const enriched = requests.map(enrichRequest);
  return {
    total: enriched.length,
    open: enriched.filter((item) => !['closed'].includes(item.status)).length,
    urgent: enriched.filter((item) => item.priorityCode === 'P1').length,
    waitingOnCustomer: enriched.filter((item) => item.status === 'pending_customer').length,
    resolvedToday: enriched.filter((item) => item.status === 'resolved').length
  };
};
