export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  description: string;
}

export const workspaceNavigation: NavigationItem[] = [
  { id: 'overview', label: 'Overview', path: '/', description: 'KPI cards and operational summary' },
  { id: 'service-requests', label: 'Service Requests', path: '/service-requests', description: 'Case workbench and timeline' },
  { id: 'queue', label: 'Queue', path: '/queue', description: 'Routing and queue distribution' },
  { id: 'diagnostics', label: 'Diagnostics', path: '/diagnostics', description: 'Deployment and runtime signatures' }
];
