// SPDX-License-Identifier: Apache-2.0

import type { MirrorNodeBlockFixture } from './types';
import { blockHash, blockNumber, blockTransactionCount, gasUsed1, gasUsed2 } from './values';

export const defaultBlock: MirrorNodeBlockFixture = {
  count: blockTransactionCount,
  hapi_version: '0.27.0',
  hash: blockHash,
  name: '2022-05-03T06_46_26.060890949Z.rcd',
  number: blockNumber,
  previous_hash: '0xf7d6481f659c866c35391ee230c374f163642ebf13a5e604e04a95a9ca48a298dc2dfa10f51bcbaab8ae23bc6d662a0b',
  size: null,
  timestamp: {
    from: '1651560386.060890949',
    to: '1651560389.060890949',
  },
  gas_used: gasUsed1 + gasUsed2,
  logs_bloom: '0x',
};
