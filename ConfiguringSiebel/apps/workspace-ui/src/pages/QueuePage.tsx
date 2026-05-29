import React from 'react';
import type { ServiceRequest } from '@domain/index';
import { QueueBoard } from '../components/QueueBoard';

export const QueuePage = ({ requests }: { requests: ServiceRequest[] }) => (
  <>
    <div className="panel">
      <h3>Queue Routing</h3>
      <p>
        This view groups inbound cases by queue to mirror how case managers, supervisors, and platform
        teams inspect load, priority, and ownership.
      </p>
    </div>
    <QueueBoard requests={requests} />
  </>
);
