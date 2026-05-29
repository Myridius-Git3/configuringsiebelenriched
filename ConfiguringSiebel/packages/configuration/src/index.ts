export type EnvironmentName = 'dev' | 'uat';

export interface ServiceRequestConfig {
  intake: {
    severityRequired: boolean;
    summaryRequired: boolean;
  };
  routing: {
    defaultQueue: string;
    escalationThresholdHours: number;
  };
  closure: {
    resolutionSummaryRequired: boolean;
    supervisorApprovalRequired: boolean;
  };
}

export interface EnvironmentProfile {
  profile: EnvironmentName;
  environment: string;
  customerTierDefaults: {
    standard: string;
    strategic: string;
  };
  approvalMode?: string;
}

export const validateServiceRequestConfig = (config: ServiceRequestConfig) => {
  const errors: string[] = [];
  if (!config.routing.defaultQueue?.trim()) errors.push('routing.defaultQueue is required');
  if (config.routing.escalationThresholdHours <= 0) errors.push('routing.escalationThresholdHours must be positive');
  return { valid: errors.length === 0, errors };
};

export const buildGeneratedHelmValues = (profile: EnvironmentProfile, config: ServiceRequestConfig) => ({
  profile: profile.profile,
  serviceRequest: {
    enabled: true,
    queueDashboard: true,
    diagnosticsPanel: true,
    defaultQueue: config.routing.defaultQueue,
    escalationThresholdHours: config.routing.escalationThresholdHours,
    supervisorApprovalRequired: config.closure.supervisorApprovalRequired
  }
});

export const buildGeneratedScmRelease = (profile: EnvironmentProfile, config: ServiceRequestConfig) => ({
  release_name: `service-request-platform-${profile.profile}`,
  profile: profile.profile,
  environment: profile.environment,
  defaultQueue: config.routing.defaultQueue,
  supervisorApprovalRequired: config.closure.supervisorApprovalRequired,
  escalationThresholdHours: config.routing.escalationThresholdHours
});
