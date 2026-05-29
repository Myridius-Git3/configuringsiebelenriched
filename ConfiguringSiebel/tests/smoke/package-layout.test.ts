import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const mustExist = [
  'docs/INSTALLATION_GUIDE.md',
  'docs/PACKAGE_GUIDE.md',
  'deploy/scm-source/releases/dev/service-request-platform.yaml',
  'deploy/helm-source/charts/service-request-platform/Chart.yaml',
  'siebel/presentation-models/service-request.pm.js',
  'apps/workspace-ui/src/App.tsx',
  'apps/admin-console/src/App.tsx'
];

test('final package source layout includes expected assets', () => {
  for (const file of mustExist) {
    assert.equal(existsSync(file), true, `${file} should exist`);
  }
});
