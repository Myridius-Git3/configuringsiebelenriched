import React from 'react';
import type { ServiceRequest } from '@domain/index';

export const RequestDetail = ({ request }: { request?: ServiceRequest }) => {
  if (!request) {
    return <div className="panel">Select a request to inspect service history and actions.</div>;
  }

  return (
    <div className="panel detail-panel">
      <h3>{request.summary}</h3>
      <div className="detail-grid">
        <div><strong>ID</strong><span>{request.id}</span></div>
        <div><strong>Status</strong><span>{request.status}</span></div>
        <div><strong>Severity</strong><span>{request.severity}</span></div>
        <div><strong>Priority</strong><span>{request.priorityCode ?? '-'}</span></div>
        <div><strong>Queue</strong><span>{request.ownerQueue ?? '-'}</span></div>
        <div><strong>Agent</strong><span>{request.ownerAgent ?? '-'}</span></div>
        <div><strong>SLA target</strong><span>{request.slaTargetAt ?? '-'}</span></div>
        <div><strong>Customer tier</strong><span>{request.customerTier}</span></div>
      </div>
      <p>{request.description}</p>
      <h4>Timeline</h4>
      <ul className="timeline">
        {request.comments.map((comment) => (
          <li key={comment.id}>
            <strong>{comment.author}</strong>
            <span>{comment.at}</span>
            <p>{comment.message}</p>
          </li>
        ))}
      </ul>
      {request.resolutionSummary ? (
        <div className="resolution-box">
          <strong>Resolution summary</strong>
          <p>{request.resolutionSummary}</p>
        </div>
      ) : null}
    </div>
  );
};
