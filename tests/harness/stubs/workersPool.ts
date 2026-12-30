// SPDX-License-Identifier: Apache-2.0

import type Piscina from 'piscina';

import { ConfigService } from '../../../src/config-service/services';
import { type ICacheClient } from '../../../src/relay/lib/clients/cache/ICacheClient';
import { type MirrorNodeClient } from '../../../src/relay/lib/clients/mirrorNodeClient';
import { type CommonService } from '../../../src/relay/lib/services/ethService/ethCommonService/CommonService';
import { createWorkerContext } from '../../../src/relay/lib/services/workersService/workerContext';
import handleTask, { type WorkerTask } from '../../../src/relay/lib/services/workersService/workers';
import { WorkersPool } from '../../../src/relay/lib/services/workersService/WorkersPool';
import { ConfigServiceTestHelper } from '../../config-service/configServiceTestHelper';

export const mockWorkersPool = async (
  mirrorNodeInstance: MirrorNodeClient,
  commonService: CommonService,
  cacheService: ICacheClient,
): Promise<void> => {
  const ctx = createWorkerContext(mirrorNodeInstance, cacheService, commonService);

  const pool = WorkersPool as typeof WorkersPool & { _innerRun?: typeof WorkersPool.run };
  if (!pool['_innerRun']) pool['_innerRun'] = WorkersPool['run'];

  WorkersPool['run'] = ConfigService.get('WORKERS_POOL_ENABLED')
    ? pool['_innerRun']!
    : ((async (options: WorkerTask): Promise<unknown> => {
        ConfigServiceTestHelper.dynamicOverride('WORKERS_POOL_ENABLED', true);
        const result = await pool['_innerRun']!(options, mirrorNodeInstance, cacheService);
        ConfigServiceTestHelper.dynamicOverride('WORKERS_POOL_ENABLED', false);
        return result;
      }) as typeof WorkersPool.run);

  WorkersPool['instance'] = {
    run: async (task: WorkerTask) => {
      // Simulate the Piscina worker boundary: a real worker runs wrapError(e) with a live
      // parentPort, serialising the error into new Error(JSON.stringify(e)) before Piscina's
      // postMessage transports it back to the main thread. We replicate that here so that
      // unwrapError() receives the same JSON-encoded envelope and can reconstruct typed Error
      // instances (JsonRpcError, MirrorNodeClientError) from the main-thread module graph,
      // guaranteeing instanceof checks downstream remain correct.
      try {
        return await handleTask(task, ctx);
      } catch (e) {
        throw new Error(JSON.stringify(e), { cause: e });
      }
    },
  } as Piscina<WorkerTask, unknown>;
};
