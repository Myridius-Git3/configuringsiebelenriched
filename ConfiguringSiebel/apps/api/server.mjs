import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const json = (file) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));

const serviceRequests = json('packages/scenario-catalog/runtime-data/service-requests.json');
const diagnostics = json('packages/scenario-catalog/runtime-data/diagnostics.json');
const packaging = json('packages/scenario-catalog/runtime-data/packaging-summary.json');

const send = (res, status, payload) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify(payload, null, 2));
};

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  if (url.pathname === '/api/health') return send(res, 200, { ok: true, service: 'configsiebel-api', version: '0.3.0' });
  if (url.pathname === '/api/service-requests') return send(res, 200, { items: serviceRequests });
  if (url.pathname === '/api/diagnostics') return send(res, 200, { items: diagnostics });
  if (url.pathname === '/api/packaging') return send(res, 200, packaging);
  if (url.pathname === '/api/release-manifest') {
    const manifestPath = path.join(root, 'release', 'ConfiguringSiebel-enriched-final', 'generated', 'release-manifest.json');
    if (existsSync(manifestPath)) {
      return send(res, 200, JSON.parse(readFileSync(manifestPath, 'utf8')));
    }
    return send(res, 404, { error: 'release-manifest-not-found' });
  }
  return send(res, 404, { error: 'not-found', path: url.pathname });
});

const port = Number(process.env.PORT || 8787);
server.listen(port, () => {
  console.log(`ConfiguringSiebel+ API listening on http://localhost:${port}`);
});
