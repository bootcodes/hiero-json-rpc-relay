// SPDX-License-Identifier: Apache-2.0

import { type IMirrorNodeTransactionRecord } from '../../../src/relay/lib/types';

export const buildCryptoTransferTransaction = (
  from: string,
  to: string,
  amount: number,
  args: { timestamp?: string; transactionHash?: string; transactionId?: string } = {},
): IMirrorNodeTransactionRecord => {
  return {
    assessed_custom_fees: [],
    bytes: null,
    charged_tx_fee: 2116872,
    consensus_timestamp: args.timestamp || '1669207658.365113311',
    entity_id: null,
    max_fee: '100000000',
    memo_base64: 'UmVsYXkgdGVzdCB0b2tlbiB0cmFuc2Zlcg==',
    name: 'CRYPTOTRANSFER',
    nft_transfers: [],
    node: '0.0.8',
    nonce: 0,
    parent_consensus_timestamp: null,
    result: 'SUCCESS',
    scheduled: false,
    staking_reward_transfers: [],
    token_transfers: [],
    transaction_hash: args.transactionHash || 'OpCU4upAgJEBv2bjaoIurl4UYI4tuNA44ChtlKj+l0g0EvKbBpVI7lmnzeswVibQ',
    transaction_id: args.transactionId || '0.0.28527683-1669207645-620109637',
    transfers: [
      {
        account: '0.0.8',
        amount: 99202,
        is_approval: false,
      },
      {
        account: from,
        amount: -1 * amount,
        is_approval: false,
      },
      {
        account: to,
        amount: amount,
        is_approval: false,
      },
    ],
    valid_duration_seconds: '120',
    valid_start_timestamp: '1669207645.620109637',
  };
};
