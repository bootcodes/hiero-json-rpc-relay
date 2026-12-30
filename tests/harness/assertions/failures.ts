// SPDX-License-Identifier: Apache-2.0

import { expect } from 'chai';

import { type Eth, type JsonRpcError } from '../../../src/relay';
import { type ContractService } from '../../../src/relay/lib/services/ethService/contractService/ContractService';
import { type IContractCallRequest, type IGetLogsParams, type RequestDetails } from '../../../src/relay/lib/types';

export const expectUnsupportedMethod = (result: JsonRpcError): void => {
  expect(result).to.have.property('code');
  expect(result.code).to.be.equal(-32601);
  expect(result).to.have.property('name');
  expect(result.name).to.be.equal('Method not found');
  expect(result).to.have.property('message');
  expect(result.message).to.be.equal('Unsupported JSON-RPC method');
};

export const expectedError = (): void => {
  expect(true).to.eq(false);
};

export const ethCallFailing = async <E>(
  contractService: Pick<ContractService, 'call'>,
  args: IContractCallRequest,
  block: string | null,
  requestDetails: RequestDetails,
  assertFunc: (error: E) => void,
): Promise<void> => {
  let hasError = false;
  try {
    await contractService.call(args, block, requestDetails);
  } catch (error) {
    hasError = true;
    assertFunc(error as E);
  }
  expect(hasError).to.eq(true);
};

type GetLogsFilter = { [K in keyof IGetLogsParams]: IGetLogsParams[K] | null };

export async function ethGetLogsFailing<E>(
  ethImpl: Eth,
  args: [filter: GetLogsFilter, requestDetails: RequestDetails],
  assertFunc: (error: E) => void,
): Promise<void> {
  let hasError = false;
  try {
    await ethImpl.getLogs(...(args as Parameters<Eth['getLogs']>));
    expect(true).to.eq(false);
  } catch (error) {
    hasError = true;
    assertFunc(error as E);
  }
  expect(hasError).to.eq(true);
}

/**
 * Verifies the result of a function call.
 * @param {() => Promise<T>} func - The function to call.
 * @param {Partial<T> | null} expected - The expected result.
 * @param {string} [errorMessage] - The expected error message.
 * @param {Function | Error} [errorType] - The expected error type.
 * @returns {Promise<void>} - A promise that resolves when the verification is complete.
 * @template T
 */
export const verifyResult = async <T>(
  func: () => Promise<T>,
  expected: Partial<T> | null,
  errorMessage?: string,
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  errorType?: Function | Error,
): Promise<void> => {
  if (expected) {
    await expect(func()).to.eventually.deep.include(expected);
  } else {
    if (errorType) {
      await expect(func()).to.eventually.be.rejectedWith(errorType, errorMessage);
    } else if (errorMessage) {
      await expect(func()).to.eventually.be.rejectedWith(errorMessage);
    } else {
      await expect(func()).to.eventually.be.rejected;
    }
  }
};
