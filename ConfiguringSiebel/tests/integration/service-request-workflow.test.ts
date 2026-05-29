import test from 'node:test';
import assert from 'node:assert/strict';
import { serviceRequestSeedData } from '../../packages/domain/src/index';
import { closeRequest, routeRequest, resolveRequest } from '../../packages/flows/src/index';

test('routeRequest assigns queue and keeps request operable', () => {
  const routed = routeRequest(serviceRequestSeedData[1], 'CSR_SPECIAL_HANDLING');
  assert.equal(routed.ownerQueue, 'CSR_SPECIAL_HANDLING');
  assert.equal(routed.status, 'routed');
});

test('closeRequest requires resolution summary', () => {
  assert.throws(() => closeRequest(serviceRequestSeedData[1]));
});

test('resolve then close request succeeds', () => {
  const resolved = resolveRequest(serviceRequestSeedData[1], 'Mapped the missing resolution code.');
  const closed = closeRequest(resolved);
  assert.equal(closed.status, 'closed');
});
