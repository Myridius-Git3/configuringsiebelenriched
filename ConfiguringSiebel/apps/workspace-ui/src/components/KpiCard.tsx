import React from 'react';

export const KpiCard = ({ label, value, accent }: { label: string; value: string | number; accent: string }) => (
  <div className="kpi-card" style={{ borderTopColor: accent }}>
    <div className="kpi-label">{label}</div>
    <div className="kpi-value">{value}</div>
  </div>
);
