// SPDX-License-Identifier: Apache-2.0

import sinon from 'sinon';

import { SDKClient } from '../../../src/relay/lib/clients';
import { asSdkClientProvider } from '../stubs/hapiService';
import { mockWorkersPool } from '../stubs/workersPool';
import { type EthTestEnv, generateEthTestEnv } from './ethTestEnv';

export interface UseEthEnvOptions {
  /** Passed to generateEthTestEnv as ETH_FEE_HISTORY_FIXED. */
  fixedFeeHistory?: boolean;
  /** Give every test a fresh SDKClient stub, so no test reaches a consensus node. */
  stubSdkClient?: boolean;
  /** Run worker tasks in-process through mockWorkersPool. */
  workersPool?: boolean;
}

/**
 * Builds an eth test env for the enclosing describe and registers the hooks every eth spec shares: the cache and
 * the Mirror Node REST mock are cleared before each test and the REST handlers dropped after it.
 *
 * Call it at the top of the describe, before the spec's own hooks, so they run after these. The env is built
 * while the describe body runs, as generateEthTestEnv always was, so describe-level env overrides (applied in a
 * before hook) do not reach the constructors; a spec that needs that must build its env inside the test.
 */
export function useEthEnv(options: UseEthEnvOptions = {}): EthTestEnv {
  const env = generateEthTestEnv(options.fixedFeeHistory);
  let getSdkClientStub: sinon.SinonStub | undefined;

  if (options.workersPool) {
    before(async function () {
      await mockWorkersPool(env.mirrorNodeInstance, env.commonService, env.cacheService);
    });
  }

  beforeEach(async function () {
    await env.cacheService.clear();
    env.restMock.reset();
    if (options.stubSdkClient) {
      getSdkClientStub = sinon
        .stub(asSdkClientProvider(env.hapiServiceInstance), 'getSDKClient')
        .returns(sinon.createStubInstance(SDKClient));
    }
  });

  afterEach(function () {
    getSdkClientStub?.restore();
    env.restMock.resetHandlers();
  });

  return env;
}
