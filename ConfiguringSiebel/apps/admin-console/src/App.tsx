import React from 'react';
import { diagnosticSignatures } from '@diagnostics/index';

const packagingAreas = [
  { title: 'SCM source', path: 'deploy/scm-source', purpose: 'release descriptors and environment records' },
  { title: 'Helm source', path: 'deploy/helm-source', purpose: 'charts, values, and config maps' },
  { title: 'paramconfig', path: 'deploy/paramconfig', purpose: 'runtime parameter profiles' },
  { title: 'Siebel assets', path: 'siebel/', purpose: 'manifest, PM, PR, and mapping stubs' }
];

export const App = () => (
  <div className="admin-shell">
    <section className="panel hero">
      <h1>ConfiguringSiebel+ Admin Console</h1>
      <p>Packaging and operations companion view for the enriched Service Request reference implementation.</p>
    </section>
    <section className="grid">
      {packagingAreas.map((area) => (
        <div key={area.title} className="panel card">
          <h2>{area.title}</h2>
          <p><strong>Path:</strong> {area.path}</p>
          <p>{area.purpose}</p>
        </div>
      ))}
    </section>
    <section className="panel">
      <h2>Diagnostics signatures</h2>
      {diagnosticSignatures.map((item) => (
        <div key={item.id} className="diag-item">
          <h3>{item.id}</h3>
          <p>{item.symptom}</p>
          <p><strong>Action:</strong> {item.recommendedAction}</p>
        </div>
      ))}
    </section>
  </div>
);
