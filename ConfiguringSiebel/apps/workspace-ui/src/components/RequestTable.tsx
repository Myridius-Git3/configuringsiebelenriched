import React from 'react';
import type { ServiceRequest } from '@domain/index';

export const RequestTable = ({ requests, onSelect, selectedId }: { requests: ServiceRequest[]; onSelect: (id: string) => void; selectedId?: string }) => (
  <table className="request-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Customer</th>
        <th>Summary</th>
        <th>Status</th>
        <th>Priority</th>
        <th>Queue</th>
      </tr>
    </thead>
    <tbody>
      {requests.map((request) => (
        <tr key={request.id} className={request.id === selectedId ? 'selected' : ''} onClick={() => onSelect(request.id)}>
          <td>{request.id}</td>
          <td>{request.customerName}</td>
          <td>{request.summary}</td>
          <td>{request.status}</td>
          <td>{request.priorityCode ?? '-'}</td>
          <td>{request.ownerQueue ?? '-'}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
