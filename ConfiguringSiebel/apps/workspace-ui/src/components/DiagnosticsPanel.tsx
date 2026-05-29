import React from 'react';
import { diagnostics } from '../data/mockAppData';

export const DiagnosticsPanel = () => (
  <div className="panel diagnostics-list">
    <h3>Diagnostics signatures</h3>
    {diagnostics.map((item) => (
      <div key={item.id} className="diagnostic-item">
        <h4>{item.id}</h4>
        <p><strong>Symptom:</strong> {item.symptom}</p>
        <p><strong>Probable cause:</strong> {item.probableCause}</p>
        <p><strong>Recommended action:</strong> {item.recommendedAction}</p>
      </div>
    ))}
  </div>
);
