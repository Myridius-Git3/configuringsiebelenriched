import test from 'node:test';
import assert from 'node:assert/strict';
import { derivePriorityCode, deriveSlaTargetAt, serviceRequestSeedData, summarizeQueue } from '../../packages/domain/src/index';

test('derivePriorityCode maps severity and tier to priority', () => {
  assert.equal(derivePriorityCode('critical', 'strategic'), 'P1');
  assert.equal(derivePriorityCode('low', 'community'), 'P4');
});

test('deriveSlaTargetAt returns later ISO timestamp', () => {
  const created = '2026-05-29T00:00:00Z';
  const target = deriveSlaTargetAt(created, 'high', 'standard');
  assert.ok(target > created);
});

test('summarizeQueue returns expected aggregate values', () => {
  const summary = summarizeQueue(serviceRequestSeedData);
  assert.equal(summary.total, 4);
  assert.equal(summary.urgent, 1);
});
