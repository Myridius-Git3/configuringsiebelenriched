import React from 'react';
import type { ServiceRequest } from '@domain/index';
import { RequestTable } from '../components/RequestTable';
import { RequestDetail } from '../components/RequestDetail';

export const ServiceRequestsPage = ({
  requests,
  selectedId,
  onSelect
}: {
  requests: ServiceRequest[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) => {
  const selected = requests.find((item) => item.id === selectedId) ?? requests[0];

  return (
    <div className="two-column-layout">
      <div className="panel">
        <h3>Service Request Workbench</h3>
        <RequestTable requests={requests} onSelect={onSelect} selectedId={selected?.id} />
      </div>
      <RequestDetail request={selected} />
    </div>
  );
};
