import { execSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const releaseRoot = path.join(root, 'release', 'ConfiguringSiebel-enriched-final');
const zipPath = path.join(root, 'release', 'ConfiguringSiebel-enriched-final.zip');

execSync(`rm -f "${zipPath}" && cd "${path.dirname(releaseRoot)}" && zip -qr "${zipPath}" "${path.basename(releaseRoot)}"`);
console.log(`Created zip at ${zipPath}`);
