// SPDX-License-Identifier: Apache-2.0

import type { MirrorNodeContractLog } from '../../../src/relay/lib/types/mirrorNode';
import {
  blockHash,
  blockHash2,
  blockHash3,
  blockNumber,
  blockNumber2,
  blockNumber3,
  contractHash1,
  contractHash2,
  contractHash3,
  contractId1,
  contractId2,
  contractTimestamp1,
  contractTimestamp2,
  contractTimestamp3,
} from './values';

export const defaultLogTopics = [
  '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef',
  '0x0000000000000000000000000000000000000000000000000000000000000000',
  '0x000000000000000000000000000000000000000000000000000000000208fa13',
  '0x0000000000000000000000000000000000000000000000000000000000000005',
];

export const blockLogsBloom =
  '0x00000000000000000000000000000000000000000000000080010000000000100000000000080000000000000000000000000000000000000000000000000000000000000000000000000080008000000000000000000000000000000000000000000080000000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000480000040000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000';

export const logBloom1 = '0x1111';

export const logBloom2 = '0x2222';

export const logBloom3 = '0x3333';

export const logBloom4 = '0x4444';

export const defaultLogs1: MirrorNodeContractLog[] = [
  {
    address: '0x0000000000000000000000000000000002131951',
    bloom: logBloom1,
    contract_id: contractId1,
    data: '0x',
    index: 0,
    topics: defaultLogTopics,
    timestamp: contractTimestamp1,
    block_hash: blockHash,
    block_number: blockNumber,
    transaction_hash: contractHash1,
    transaction_index: 1,
  },
  {
    address: '0x0000000000000000000000000000000002131951',
    bloom: logBloom2,
    contract_id: contractId1,
    data: '0x',
    index: 1,
    topics: defaultLogTopics,
    timestamp: contractTimestamp1,
    block_hash: blockHash,
    block_number: blockNumber,
    transaction_hash: contractHash1,
    transaction_index: 1,
  },
];

export const defaultLogs2: MirrorNodeContractLog[] = [
  {
    address: '0x0000000000000000000000000000000002131951',
    bloom: logBloom3,
    contract_id: contractId1,
    data: '0x',
    index: 0,
    topics: [],
    timestamp: contractTimestamp2,
    block_hash: blockHash2,
    block_number: blockNumber2,
    transaction_hash: contractHash2,
    transaction_index: 1,
  },
];

export const defaultLogs3: MirrorNodeContractLog[] = [
  {
    address: '0x0000000000000000000000000000000002131951',
    bloom: logBloom4,
    contract_id: contractId2,
    data: '0x',
    index: 0,
    topics: [],
    timestamp: contractTimestamp3,
    block_hash: blockHash3,
    block_number: blockNumber3,
    transaction_hash: contractHash3,
    transaction_index: 1,
  },
];

export const defaultLogsList = defaultLogs1.concat(defaultLogs2).concat(defaultLogs3);

export const defaultLogs: { logs: MirrorNodeContractLog[] } = {
  logs: defaultLogsList,
};
