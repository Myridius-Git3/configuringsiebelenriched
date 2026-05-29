import type { ServiceRequest } from './types';

export const serviceRequestSeedData: ServiceRequest[] = [
  {
    id: 'SR-100245',
    customerId: 'C-1001',
    customerName: 'Acme Utilities',
    customerTier: 'strategic',
    summary: 'Outbound integration queue blocked after patching',
    description: 'Messages are backing up in the EAI queue after the monthly update window.',
    severity: 'critical',
    status: 'in_progress',
    channel: 'portal',
    ownerQueue: 'CSR_PLATFORM',
    ownerAgent: 'Nina Shah',
    priorityCode: 'P1',
    createdAt: '2026-05-28T09:15:00Z',
    updatedAt: '2026-05-29T08:40:00Z',
    slaTargetAt: '2026-05-29T13:15:00Z',
    tags: ['integration', 'monthly-update', 'priority-customer'],
    comments: [
      { id: 'C1', author: 'Portal User', at: '2026-05-28T09:15:00Z', message: 'Queue backlog started after the patch deployment.' },
      { id: 'C2', author: 'Nina Shah', at: '2026-05-29T08:40:00Z', message: 'Reproduced in UAT and tracing container overlay values.' }
    ]
  },
  {
    id: 'SR-100246',
    customerId: 'C-1002',
    customerName: 'Northwind Services',
    customerTier: 'standard',
    summary: 'Service agents cannot close requests without resolution code',
    description: 'Closure path is blocked because the resolution mapping is missing for a new queue.',
    severity: 'high',
    status: 'triaged',
    channel: 'email',
    ownerQueue: 'CSR_L2',
    priorityCode: 'P2',
    createdAt: '2026-05-28T14:35:00Z',
    updatedAt: '2026-05-29T07:10:00Z',
    slaTargetAt: '2026-05-30T02:35:00Z',
    tags: ['closure', 'queue-configuration'],
    comments: [
      { id: 'C3', author: 'Queue Manager', at: '2026-05-29T07:10:00Z', message: 'Needs routing and configuration validation.' }
    ]
  },
  {
    id: 'SR-100247',
    customerId: 'C-1003',
    customerName: 'Apex Health',
    customerTier: 'standard',
    summary: 'Attachment export to desktop intermittently fails',
    description: 'Users report a desktop handoff issue when exporting documents from the case screen.',
    severity: 'medium',
    status: 'pending_customer',
    channel: 'phone',
    ownerQueue: 'CSR_DESKTOP',
    ownerAgent: 'Luis Chen',
    priorityCode: 'P3',
    createdAt: '2026-05-27T11:00:00Z',
    updatedAt: '2026-05-29T06:20:00Z',
    slaTargetAt: '2026-05-31T11:00:00Z',
    tags: ['disa', 'desktop-integration'],
    comments: [
      { id: 'C4', author: 'Luis Chen', at: '2026-05-29T06:20:00Z', message: 'Waiting for customer workstation logs.' }
    ]
  },
  {
    id: 'SR-100248',
    customerId: 'C-1004',
    customerName: 'Blue Orchard',
    customerTier: 'community',
    summary: 'Navigation labels misaligned on tablet layout',
    description: 'Open UI customization looks off in a narrow viewport.',
    severity: 'low',
    status: 'resolved',
    channel: 'portal',
    ownerQueue: 'CSR_UI',
    ownerAgent: 'Sara Nouri',
    priorityCode: 'P4',
    createdAt: '2026-05-25T16:10:00Z',
    updatedAt: '2026-05-28T19:20:00Z',
    slaTargetAt: '2026-06-02T16:10:00Z',
    resolutionSummary: 'Adjusted applet wrapper spacing and rebuilt mobile layout template.',
    tags: ['open-ui', 'responsive'],
    comments: [
      { id: 'C5', author: 'Sara Nouri', at: '2026-05-28T19:20:00Z', message: 'Fix available and ready for confirmation.' }
    ]
  }
];
