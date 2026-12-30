// SPDX-License-Identifier: Apache-2.0

import { type Logger } from 'pino';
import { type RedisClientType } from 'redis';

import { RedisClientManager } from '../../../src/relay/lib/clients/redisClientManager';
import { overrideEnvsInMochaDescribe } from '../env/overrideEnvs';
import { RedisInMemoryServer } from './redisInMemoryServer';

export const useInMemoryRedisServer = (logger: Logger, port: number): void => {
  overrideEnvsInMochaDescribe({ TEST: false, REDIS_ENABLED: true, REDIS_URL: `redis://127.0.0.1:${port}` });

  let redisInMemoryServer: RedisInMemoryServer;

  before(async () => {
    redisInMemoryServer = await startRedisInMemoryServer(logger, port);
    (RedisClientManager as unknown as { client: RedisClientType | null }).client = null;
  });

  after(async () => {
    await stopRedisInMemoryServer(redisInMemoryServer);
  });
};

export const startRedisInMemoryServer = async (logger: Logger, port: number): Promise<RedisInMemoryServer> => {
  const redisInMemoryServer = new RedisInMemoryServer(logger.child({ module: 'RedisInMemoryServer' }), port);
  await redisInMemoryServer.start();
  return redisInMemoryServer;
};

export const stopRedisInMemoryServer = async (redisInMemoryServer: RedisInMemoryServer): Promise<void> => {
  await redisInMemoryServer.stop();
};
