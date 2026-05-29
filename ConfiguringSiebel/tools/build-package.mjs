import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { buildGeneratedHelmValues, buildGeneratedScmRelease, validateServiceRequestConfig } from '../packages/configuration/src/index.ts';

const root = process.cwd();
const releaseRoot = path.join(root, 'release', 'ConfiguringSiebel-enriched-final');
const builtApps = [
  { name: 'workspace-ui', source: path.join(root, 'apps', 'workspace-ui', 'dist') },
  { name: 'admin-console', source: path.join(root, 'apps', 'admin-console', 'dist') }
];

for (const app of builtApps) {
  if (!existsSync(app.source)) {
    throw new Error(`Missing built app output: ${app.source}`);
  }
}

const parseYamlLike = (text) => {
  const lines = text.split('\n');
  const result = {};
  const stack = [{ indent: -1, obj: result }];
  for (const raw of lines) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const indent = raw.match(/^\s*/)[0].length;
    const line = raw.trim();
    while (stack.length && indent <= stack[stack.length - 1].indent) stack.pop();
    const parent = stack[stack.length - 1].obj;
    if (line.endsWith(':')) {
      const key = line.slice(0, -1);
      parent[key] = {};
      stack.push({ indent, obj: parent[key] });
    } else {
      const idx = line.indexOf(':');
      const key = line.slice(0, idx).trim();
      let value = line.slice(idx + 1).trim();
      if (value === 'true') value = true;
      else if (value === 'false') value = false;
      else if (!Number.isNaN(Number(value)) && value !== '') value = Number(value);
      parent[key] = value;
    }
  }
  return result;
};

const writeYaml = (obj, indent = 0) =>
  Object.entries(obj)
    .map(([key, value]) => {
      const pad = ' '.repeat(indent);
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return `${pad}${key}:\n${writeYaml(value, indent + 2)}`;
      }
      return `${pad}${key}: ${String(value)}`;
    })
    .join('\n');

rmSync(releaseRoot, { recursive: true, force: true });
mkdirSync(releaseRoot, { recursive: true });
mkdirSync(path.join(releaseRoot, 'apps'), { recursive: true });
mkdirSync(path.join(releaseRoot, 'generated', 'scm', 'dev'), { recursive: true });
mkdirSync(path.join(releaseRoot, 'generated', 'scm', 'uat'), { recursive: true });
mkdirSync(path.join(releaseRoot, 'generated', 'helm', 'dev'), { recursive: true });
mkdirSync(path.join(releaseRoot, 'generated', 'helm', 'uat'), { recursive: true });

const copyTargets = [
  'ENRICHMENT_BLUEPRINT.md',
  'README_ENRICHED.md',
  'docs/INSTALLATION_GUIDE.md',
  'docs/PACKAGE_GUIDE.md',
  'docs/PRODUCTIONIZATION_GUIDE.md',
  'docs/USER_GUIDE.md',
  'docs/RELEASE_NOTES.md',
  'docs/architecture',
  'docs/flows',
  'deploy',
  'siebel',
  'apps/api',
  'packages/scenario-catalog',
  'packages/sta-assets',
  'packages/diagnostics/signatures'
];

for (const target of copyTargets) {
  const src = path.join(root, target);
  const dest = path.join(releaseRoot, target);
  cpSync(src, dest, { recursive: true });
}

for (const app of builtApps) {
  cpSync(app.source, path.join(releaseRoot, 'apps', app.name), { recursive: true });
}

const profiles = ['dev', 'uat'];
const baseParamConfigText = readFileSync(path.join(root, 'deploy', 'paramconfig', 'base', 'service-request.yaml'), 'utf8');
const baseParsed = parseYamlLike(baseParamConfigText);
const baseConfig = baseParsed.serviceRequest;
const validation = validateServiceRequestConfig(baseConfig);
if (!validation.valid) throw new Error(`Invalid service request config: ${validation.errors.join(', ')}`);

for (const profileName of profiles) {
  const profileText = readFileSync(path.join(root, 'deploy', 'profiles', `${profileName}.yaml`), 'utf8');
  const profile = parseYamlLike(profileText);
  const helmValues = buildGeneratedHelmValues(profile, baseConfig);
  const scmRelease = buildGeneratedScmRelease(profile, baseConfig);
  writeFileSync(path.join(releaseRoot, 'generated', 'helm', profileName, 'service-request-values.yaml'), writeYaml(helmValues) + '\n');
  writeFileSync(path.join(releaseRoot, 'generated', 'scm', profileName, 'service-request-release.yaml'), writeYaml(scmRelease) + '\n');
}

const walk = (dir, base = dir) =>
  readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    const rel = path.relative(base, full);
    return statSync(full).isDirectory() ? walk(full, base) : [rel];
  });

const manifest = {
  package: 'ConfiguringSiebel-enriched-final',
  version: JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version,
  generatedAt: new Date().toISOString(),
  contents: walk(releaseRoot)
};

writeFileSync(path.join(releaseRoot, 'generated', 'release-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Generated release package at ${releaseRoot}`);
