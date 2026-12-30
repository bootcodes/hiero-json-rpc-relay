// SPDX-License-Identifier: Apache-2.0

import { type SDKClient } from '../../../../src/relay/lib/clients/sdkClient';
import type HAPIService from '../../../../src/relay/lib/services/hapiService/hapiService';

export interface SdkClientProvider {
  getSDKClient(): SDKClient;
}

export const asSdkClientProvider = (service: HAPIService): SdkClientProvider => service as unknown as SdkClientProvider;

export function contractResultsByNumberByIndexURL(number: number, index: number): string {
  return `contracts/results?block.number=${number}&transaction.index=${index}&limit=100&order=asc&hbar=false`;
}

export function contractResultsByHashByIndexURL(hash: string, index: number): string {
  return `contracts/results?block.hash=${hash}&transaction.index=${index}&limit=100&order=asc&hbar=false`;
}

export function balancesByAccountIdByTimestampURL(id: string, timestamp?: string): string {
  const timestampQuery = timestamp ? `&timestamp=${timestamp}` : '';
  return `balances?account.id=${id}${timestampQuery}`;
}
