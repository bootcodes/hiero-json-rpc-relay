// SPDX-License-Identifier: Apache-2.0

import type { IContractCallRequest } from '../../../src/relay/lib/types/mirrorNode';
import type { MirrorNodeContractFixture } from './types';

export const defaultContract: MirrorNodeContractFixture = {
  contract_id: '0.0.1052',
  created_timestamp: '1659622477.294172233',
  evm_address: '0x000000000000000000000000000000000000041c',
  timestamp: {
    from: '1659622477.294172233',
    to: null,
  },
  bytecode: '0x123456',
  runtime_bytecode: '0x608060405234801561001057600080fd5b5060405161078938038061078983398181016040528101906100321234',
};

export const defaultCallData = {
  from: '0x0000000000000000000000000000000000001f41',
  to: '0x0000000000000000000000000000000000001f42',
  data: '0x0606',
  gas: 1000000,
  value: null,
} satisfies IContractCallRequest;

export const defaultErrorMessageText = 'Set to revert';

export const defaultErrorMessageHex =
  '0x08c379a00000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000000d53657420746f2072657665727400000000000000000000000000000000000000';
