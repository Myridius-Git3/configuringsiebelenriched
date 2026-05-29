import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGeneratedHelmValues, buildGeneratedScmRelease, validateServiceRequestConfig } from '../../packages/configuration/src/index';

test('configuration validation accepts positive threshold and queue', () => {
  const result = validateServiceRequestConfig({
    intake: { severityRequired: true, summaryRequired: true },
    routing: { defaultQueue: 'CSR_L1', escalationThresholdHours: 8 },
    closure: { resolutionSummaryRequired: true, supervisorApprovalRequired: true }
  });
  assert.equal(result.valid, true);
  assert.equal(result.errors.length, 0);
});

test('generated helm values include escalation and approval settings', () => {
  const values = buildGeneratedHelmValues(
    { profile: 'uat', environment: 'user-acceptance', customerTierDefaults: { standard: 'P3', strategic: 'P2' }, approvalMode: 'strict' },
    {
      intake: { severityRequired: true, summaryRequired: true },
      routing: { defaultQueue: 'CSR_L1', escalationThresholdHours: 8 },
      closure: { resolutionSummaryRequired: true, supervisorApprovalRequired: true }
    }
  );
  assert.equal(values.profile, 'uat');
  assert.equal(values.serviceRequest.escalationThresholdHours, 8);
  assert.equal(values.serviceRequest.supervisorApprovalRequired, true);
});

test('generated scm release uses the profile in the release name', () => {
  const release = buildGeneratedScmRelease(
    { profile: 'dev', environment: 'development', customerTierDefaults: { standard: 'P3', strategic: 'P2' } },
    {
      intake: { severityRequired: true, summaryRequired: true },
      routing: { defaultQueue: 'CSR_L1', escalationThresholdHours: 8 },
      closure: { resolutionSummaryRequired: true, supervisorApprovalRequired: true }
    }
  );
  assert.equal(release.release_name, 'service-request-platform-dev');
});
