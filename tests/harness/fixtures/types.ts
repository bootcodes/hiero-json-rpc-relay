// SPDX-License-Identifier: Apache-2.0

import type {
  IAccountInfo,
  IMirrorNodeContract,
  IMirrorNodeLinks,
  MirrorNodeBlock,
  MirrorNodeContractLog,
  MirrorNodeContractResult,
  MirrorNodeContractResultDetails,
  MirrorNodeContractResultsPage,
} from '../../../src/relay/lib/types/mirrorNode';

// Mirror Node v0.167.1 OpenAPI marks these fields nullable, but the src types do not. The fixtures keep the
// real nulls; drop these aliases once the src types are fixed against the Mirror Node contract suite.
export type MirrorNodeBlockFixture = Omit<MirrorNodeBlock, 'size'> & { size: number | null };

// Nullable in the spec, `boolean | undefined` in src.
export type MirrorNodeAccountFixture = Omit<IAccountInfo, 'receiver_sig_required'> & {
  receiver_sig_required?: boolean | null;
};

export type MirrorNodeContractFixture = Omit<IMirrorNodeContract, 'timestamp'> & {
  timestamp?: { from: string; to: string | null };
};

export type MirrorNodeContractResultFixture = Omit<MirrorNodeContractResult, 'nonce' | 'contract_id'> & {
  nonce: number | null;
  contract_id: string | null;
};

// Mirror Node returns authorization lists in snake_case with an integer nonce; src types them as the relay's
// camelCase AuthorizationListEntry.
export type MirrorNodeAuthorizationListEntryFixture = {
  address: string;
  chain_id: string;
  nonce: number;
  r: string;
  s: string;
  y_parity: string;
};

// Mirror Node error body (OpenAPI `Error` schema); src has no type for it.
export type MirrorNodeErrorFixture = {
  _status: { messages: { message: string; detail?: string | null; data?: string | null }[] };
};

export type MirrorNodeLogsPageFixture = { logs: MirrorNodeContractLog[]; links: IMirrorNodeLinks };

// These contract result fixtures predate `access_list`, `address`, `gas_consumed` and `failed_initcode`, which
// Mirror Node always returns.
// Filling them in changes what the relay reads (e.g. `address` feeds the receipt's contractAddress), so they stay
// optional here until the fixtures are regenerated from real responses.
export type MirrorNodeContractResultDetailsFixture = Omit<
  MirrorNodeContractResultDetails,
  'address' | 'gas_consumed' | 'failed_initcode'
> &
  Partial<Pick<MirrorNodeContractResultDetails, 'address' | 'gas_consumed' | 'failed_initcode'>>;

type ContractResultFieldsMissingFromFixtures = 'access_list' | 'address' | 'gas_consumed';
export type MirrorNodeContractResultsPageFixture = Omit<MirrorNodeContractResultsPage, 'results'> & {
  results: (Omit<MirrorNodeContractResult, ContractResultFieldsMissingFromFixtures> &
    Partial<Pick<MirrorNodeContractResult, ContractResultFieldsMissingFromFixtures>>)[];
};
