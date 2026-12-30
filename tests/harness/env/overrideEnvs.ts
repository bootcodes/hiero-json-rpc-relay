// SPDX-License-Identifier: Apache-2.0

import { ConfigService } from '../../../src/config-service/services';
import { type ConfigKey } from '../../../src/config-service/services/globalConfig';
import { ConfigServiceTestHelper } from '../../config-service/configServiceTestHelper';

/**
 * Temporarily overrides environment variables for the duration of the encapsulating describe block.
 * @param envs - An object containing key-value pairs of environment variables to set.
 *
 * @example
 * describe('given TEST is set to false', () => {
 *   overrideEnvsInMochaDescribe({ TEST: false });
 *
 *   it('should return false', () => {
 *     expect(ConfigService.get('TEST')).to.equal(false);
 *   });
 * });
 *
 * it('should return true', () => {
 *   expect(ConfigService.get('TEST')).to.equal(true);
 * });
 */
export const overrideEnvsInMochaDescribe = (envs: NodeJS.Dict<unknown>): void => {
  const envsToReset: NodeJS.Dict<unknown> = {};

  const overrideEnv = (key: string, value: unknown): void => {
    if (value === undefined) {
      ConfigServiceTestHelper.remove(key);
    } else {
      ConfigServiceTestHelper.dynamicOverride(key, value);
    }
  };

  before(() => {
    for (const key in envs) {
      envsToReset[key] = ConfigService.get(key as ConfigKey);
      overrideEnv(key, envs[key]);
    }
  });

  after(() => {
    for (const key in envs) {
      overrideEnv(key, envsToReset[key]);
    }
  });
};

/**
 * Overrides environment variables for the duration of the provided tests.
 *
 * @param {NodeJS.Dict<string>} envs - An object containing key-value pairs of environment variables to set.
 * @param {Function} tests - A function containing the tests to run with the overridden environment variables.
 *
 * @example
 * withOverriddenEnvsInMochaTest({ TEST: false }, () => {
 *   it('should return false', () => {
 *     expect(ConfigService.get('TEST')).to.equal(false);
 *   });
 * });
 *
 * it('should return true', () => {
 *   expect(ConfigService.get('TEST')).to.equal(true);
 * });
 */
export const withOverriddenEnvsInMochaTest = (envs: NodeJS.Dict<unknown>, tests: () => void): void => {
  const overriddenEnvs = Object.entries(envs)
    .map(([key, value]) => `${key}=${value}`)
    .join(', ');

  describe(`given ${overriddenEnvs} are set`, () => {
    overrideEnvsInMochaDescribe(envs);

    tests();
  });
};
