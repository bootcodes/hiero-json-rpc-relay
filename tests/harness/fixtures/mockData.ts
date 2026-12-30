// SPDX-License-Identifier: Apache-2.0

import type { MirrorNodeBlocksPage } from '../../../src/relay/lib/types/mirrorNode';
import type { MirrorNodeAccountFixture, MirrorNodeContractFixture, MirrorNodeErrorFixture } from './types';

type MirrorNodeErrorResponse =
  | 'badGateway'
  | 'contractReverted'
  | 'failInvalid'
  | 'gatewayTimeout'
  | 'genericBadRequest'
  | 'internalServerError'
  | 'invalidTransaction'
  | 'notFound'
  | 'notSuported'
  | 'requestRejected'
  | 'serviceUnavailable'
  | 'stateOverridesNotSupported'
  | 'tooManyRequests';

type MockData = {
  accountEvmAddress: string;
  account: MirrorNodeAccountFixture;
  blocks: MirrorNodeBlocksPage;
  contractEvmAddress: string;
  contract: MirrorNodeContractFixture;
  tokenId: string;
  tokenLongZero: string;
  // src has no type for Mirror Node token responses.
  token: Record<string, unknown>;
} & Record<MirrorNodeErrorResponse, MirrorNodeErrorFixture>;

export const mockData = {
  accountEvmAddress: '0x00000000000000000000000000000000000003f6',
  account: {
    account: '0.0.1014',
    alias: null,
    balance: {
      balance: 0,
      timestamp: '1654168500.007651338',
      tokens: [],
    },
    deleted: false,
    ethereum_nonce: 7,
    evm_address: '0x00000000000000000000000000000000000003f6',
    memo: '',
    receiver_sig_required: null,
    transactions: [],
    links: {
      next: null,
    },
  },

  blocks: {
    blocks: [
      {
        count: 17,
        hapi_version: '0.38.10',
        hash: '0xa1bff58c8980be6f08e357d78a2eeea35f57408907695d0a4e9f6bdc5ad361be717e0a89f4d4eab7c79da926d466f184',
        name: '2023-06-06T03_26_52.041881845Z.rcd.gz',
        number: 0,
        previous_hash:
          '0x000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
        size: 5496,
        timestamp: { from: '1686022012.041881845', to: '1686022013.882529003' },
        gas_used: 0,
        logs_bloom: '0x',
      },
      {
        count: 33,
        hapi_version: '0.38.10',
        hash: '0x88fbc1805d2193f45de7974259d5bde32e5a9afb071dbc9c325d4635fee1bbba3e7f99e3c3ce866dfbca7379b4535813',
        name: '2023-06-06T03_26_50.010262867Z.rcd.gz',
        number: 1,
        previous_hash:
          '0xa1bff58c8980be6f08e357d78a2eeea35f57408907695d0a4e9f6bdc5ad361be717e0a89f4d4eab7c79da926d466f184',
        size: 7068,
        timestamp: { from: '1686022010.010262867', to: '1686022011.869509167' },
        gas_used: 0,
        logs_bloom: '0x',
      },
      {
        count: 33,
        hapi_version: '0.38.10',
        hash: '0xdbc8c72721c30cfcec44a82d8c0b7ab841b36b2f8601a503fc89abed0af3747e',
        name: '2023-06-06T03_26_55.010262867Z.rcd.gz',
        number: 2,
        previous_hash:
          '0x88fbc1805d2193f45de7974259d5bde32e5a9afb071dbc9c325d4635fee1bbba3e7f99e3c3ce866dfbca7379b4535813',
        size: 7068,
        timestamp: { from: '1686022010.010262867', to: '1686022011.869509167' },
        gas_used: 0,
        logs_bloom: '0x',
      },
    ],
    links: { next: null },
  },

  contractEvmAddress: '0000000000000000000000000000000000001f41',
  contract: {
    contract_id: '0.0.2000',
    evm_address: '0000000000000000000000000000000000001f41',
    timestamp: {
      from: '1651560386.060890949',
      to: null,
    },
  },

  tokenId: '0.0.13312',
  tokenLongZero: '0x0000000000000000000000000000000000003400',
  token: {
    admin_key: {
      _type: 'ProtobufEncoded',
      key: 10101,
    },
    auto_renew_account: '0.1.2',
    created_timestamp: '1234567890.000000001',
    deleted: false,
    decimals: 1000,
    freeze_default: false,
    freeze_key: {
      _type: 'ProtobufEncoded',
      key: 10101,
    },
    initial_supply: 1000000,
    kyc_key: {
      _type: 'ProtobufEncoded',
      key: 10101,
    },
    max_supply: 9223372036854776000,
    memo: 'token memo',
    modified_timestamp: '1234567890.000000001',
    name: 'Token name',
    pause_key: {
      _type: 'ProtobufEncoded',
      key: 10101,
    },
    pause_status: 'UNPAUSED',
    supply_key: {
      _type: 'ProtobufEncoded',
      key: 10101,
    },
    supply_type: 'INFINITE',
    symbol: 'ORIGINALRDKSE',
    token_id: '0.0.13312',
    total_supply: 1000000,
    treasury_account_id: '0.1.2',
    type: 'FUNGIBLE_COMMON',
    wipe_key: {
      _type: 'ProtobufEncoded',
      key: 10101,
    },
    custom_fees: {
      created_timestamp: '1234567890.000000001',
      fixed_fees: [
        {
          amount: 100,
          collector_account_id: '0.1.5',
          denominating_token_id: '0.10.8',
        },
      ],
      fractional_fees: [
        {
          amount: {
            numerator: 12,
            denominator: 29,
          },
          collector_account_id: '0.1.6',
          denominating_token_id: '0.10.9',
          maximum: 120,
          minimum: 30,
          net_of_transfers: true,
        },
      ],
    },
  },

  notFound: {
    _status: {
      messages: [
        {
          message: 'Not found',
        },
      ],
    },
  },

  tooManyRequests: {
    _status: {
      messages: [
        {
          message: 'Too Many Requests',
        },
      ],
    },
  },

  requestRejected: {
    _status: {
      messages: [
        {
          message: 'Too Many Requests',
          detail: 'Invalid request',
          data: '',
        },
      ],
    },
  },

  contractReverted: {
    _status: {
      messages: [
        {
          message: 'CONTRACT_REVERT_EXECUTED',
          detail: '',
          data: '',
        },
      ],
    },
  },

  stateOverridesNotSupported: {
    _status: {
      messages: [
        {
          message: 'Bad Request',
          detail: '400 BAD_REQUEST "State overrides are not supported."',
          data: '',
        },
      ],
    },
  },

  invalidTransaction: {
    _status: {
      messages: [
        {
          message: 'INVALID_TRANSACTION',
          detail: '',
          data: '',
        },
      ],
    },
  },

  failInvalid: {
    _status: {
      messages: [
        {
          message: 'FAIL_INVALID',
          detail: '',
          data: '',
        },
      ],
    },
  },

  notSuported: {
    _status: {
      messages: [
        {
          message: 'Auto account creation is not supported.',
          detail: '',
          data: '',
        },
      ],
    },
  },

  genericBadRequest: {
    _status: {
      messages: [
        {
          message: 'Bad request',
          detail: 'Invalid request parameters',
          data: '',
        },
      ],
    },
  },

  internalServerError: {
    _status: {
      messages: [
        {
          message: 'Internal Server Error',
        },
      ],
    },
  },

  badGateway: {
    _status: {
      messages: [
        {
          message: 'Bad Gateway',
        },
      ],
    },
  },

  serviceUnavailable: {
    _status: {
      messages: [
        {
          message: 'Service Unavailable',
        },
      ],
    },
  },

  gatewayTimeout: {
    _status: {
      messages: [
        {
          message: 'Gateway Timeout',
        },
      ],
    },
  },
} satisfies MockData;
