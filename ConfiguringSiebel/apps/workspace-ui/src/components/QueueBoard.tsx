import React from 'react';
import type { ServiceRequest } from '@domain/index';

export const QueueBoard = ({ requests }: { requests: ServiceRequest[] }) => {
  const grouped = requests.reduce<Record<string, ServiceRequest[]>>((acc, request) => {
    const key = request.ownerQueue ?? 'UNASSIGNED';
    acc[key] = acc[key] ?? [];
    acc[key].push(request);
    return acc;
  }, {});

  return (
    <div className="queue-grid">
      {Object.entries(grouped).map(([queue, items]) => (
        <div className="panel" key={queue}>
          <h3>{queue}</h3>
          <p>{items.length} requests</p>
          <ul className="queue-list">
            {items.map((item) => (
              <li key={item.id}>
                <strong>{item.id}</strong>
                <span>{item.priorityCode ?? '-'}</span>
                <small>{item.summary}</small>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
