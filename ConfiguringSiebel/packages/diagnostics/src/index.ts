export interface DiagnosticSignature {
  id: string;
  symptom: string;
  probableCause: string;
  recommendedAction: string;
}

export const diagnosticSignatures: DiagnosticSignature[] = [
  {
    id: 'gateway-tls-handshake',
    symptom: 'Gateway TLS handshake failure during environment setup',
    probableCause: 'certificate or hostname mismatch',
    recommendedAction: 'verify profile endpoints, certificates, and persisted gateway settings'
  }
];
