// SPDX-License-Identifier: Apache-2.0

import type { INetworkFees } from '../../../src/relay/lib/types/mirrorNode';

export const defaultNetworkFees: INetworkFees = {
  fees: [
    {
      gas: 77,
      transaction_type: 'ContractCall',
    },
    {
      gas: 771,
      transaction_type: 'ContractCreate',
    },
    {
      gas: 57,
      transaction_type: 'EthereumTransaction',
    },
  ],
  timestamp: '1653644164.591111113',
};
