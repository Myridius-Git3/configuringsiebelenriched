import { diagnosticSignatures } from '@diagnostics/index';
import { serviceRequestSeedData, summarizeQueue } from '@domain/index';

export const requests = serviceRequestSeedData;
export const queueSummary = summarizeQueue(serviceRequestSeedData);
export const diagnostics = diagnosticSignatures;
