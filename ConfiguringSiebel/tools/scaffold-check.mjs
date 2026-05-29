import { existsSync } from 'node:fs';

const required = [
  'ENRICHMENT_BLUEPRINT.md',
  'docs/architecture/repo-blueprint.md',
  'deploy/scm-source/releases/dev/service-request-platform.yaml',
  'deploy/helm-source/charts/service-request-platform/Chart.yaml',
  'siebel/presentation-models/service-request.pm.js'
];

const missing = required.filter((file) => !existsSync(file));

if (missing.length > 0) {
  console.error('Missing scaffold files:', missing.join(', '));
  process.exit(1);
}

console.log('Scaffold check passed');
