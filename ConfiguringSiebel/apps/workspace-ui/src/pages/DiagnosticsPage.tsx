import React from 'react';
import { DiagnosticsPanel } from '../components/DiagnosticsPanel';

export const DiagnosticsPage = () => (
  <>
    <div className="panel">
      <h3>Diagnostics and deployment signals</h3>
      <p>
        Diagnostics is intentionally aligned to the packaging model so runtime issues can map to
        queue operations, environment overlays, and release descriptors.
      </p>
    </div>
    <DiagnosticsPanel />
  </>
);
