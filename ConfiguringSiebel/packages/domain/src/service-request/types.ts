export type ServiceRequestSeverity = 'critical' | 'high' | 'medium' | 'low';
export type CustomerTier = 'strategic' | 'standard' | 'community';
export type ServiceRequestStatus =
  | 'draft'
  | 'submitted'
  | 'triaged'
  | 'routed'
  | 'in_progress'
  | 'pending_customer'
  | 'resolved'
  | 'closed'
  | 'reopened';

export interface ServiceRequestComment {
  id: string;
  author: string;
  at: string;
  message: string;
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  customerName: string;
  customerTier: CustomerTier;
  summary: string;
  description: string;
  severity: ServiceRequestSeverity;
  status: ServiceRequestStatus;
  channel: 'phone' | 'portal' | 'email';
  ownerQueue?: string;
  ownerAgent?: string;
  priorityCode?: 'P1' | 'P2' | 'P3' | 'P4';
  createdAt: string;
  updatedAt: string;
  slaTargetAt?: string;
  resolutionSummary?: string;
  reopenReason?: string;
  tags: string[];
  comments: ServiceRequestComment[];
}
