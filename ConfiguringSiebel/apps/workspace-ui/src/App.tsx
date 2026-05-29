import React, { useMemo, useState } from 'react';
import { serviceRequestSeedData, enrichRequest } from '@domain/index';
import { workspaceNavigation } from '@ui-shell/index';
import { OverviewPage } from './pages/OverviewPage';
import { ServiceRequestsPage } from './pages/ServiceRequestsPage';
import { QueuePage } from './pages/QueuePage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';

const tabs = ['overview', 'service-requests', 'queue', 'diagnostics'] as const;
type Tab = (typeof tabs)[number];

export const App = () => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [selectedId, setSelectedId] = useState<string>(serviceRequestSeedData[0].id);
  const requests = useMemo(() => serviceRequestSeedData.map(enrichRequest), []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">CS+</div>
          <div>
            <h1>ConfiguringSiebel+</h1>
            <p>Service Request workspace</p>
          </div>
        </div>
        <nav>
          {workspaceNavigation.map((item) => (
            <button
              key={item.id}
              className={item.id === activeTab ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab(item.id as Tab)}
            >
              <span>{item.label}</span>
              <small>{item.description}</small>
            </button>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <header className="topbar panel">
          <div>
            <h2>Enriched reference implementation</h2>
            <p>Built on top of the upstream ConfiguringSiebel repository with SCM/Helm-oriented packaging.</p>
          </div>
          <div className="topbar-meta">
            <span>Domain: Service Request</span>
            <span>Packaging: SCM + Helm + paramconfig</span>
          </div>
        </header>
        {activeTab === 'overview' ? <OverviewPage /> : null}
        {activeTab === 'service-requests' ? (
          <ServiceRequestsPage requests={requests} selectedId={selectedId} onSelect={setSelectedId} />
        ) : null}
        {activeTab === 'queue' ? <QueuePage requests={requests} /> : null}
        {activeTab === 'diagnostics' ? <DiagnosticsPage /> : null}
      </main>
    </div>
  );
};
