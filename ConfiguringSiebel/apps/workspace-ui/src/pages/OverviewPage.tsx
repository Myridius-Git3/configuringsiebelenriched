import React from 'react';
import { KpiCard } from '../components/KpiCard';
import { queueSummary } from '../data/mockAppData';

export const OverviewPage = () => (
  <>
    <div className="hero panel">
      <div>
        <h2>Service Request Command Center</h2>
        <p>
          A richer, Siebel-shaped workspace focused on case intake, triage, routing, SLA visibility,
          and deployment-aware diagnostics.
        </p>
      </div>
      <div className="hero-badge">Closest practical fit to SCM/Helm packaging</div>
    </div>
    <div className="kpi-grid">
      <KpiCard label="Total requests" value={queueSummary.total} accent="#2563eb" />
      <KpiCard label="Open requests" value={queueSummary.open} accent="#7c3aed" />
      <KpiCard label="Urgent P1" value={queueSummary.urgent} accent="#dc2626" />
      <KpiCard label="Waiting on customer" value={queueSummary.waitingOnCustomer} accent="#d97706" />
      <KpiCard label="Resolved today" value={queueSummary.resolvedToday} accent="#059669" />
    </div>
  </>
);
