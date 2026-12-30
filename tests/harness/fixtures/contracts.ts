// SPDX-License-Identifier: Apache-2.0

export const defaultContract = {
  admin_key: null,
  auto_renew_account: null,
  auto_renew_period: 7776000,
  contract_id: '0.0.1052',
  created_timestamp: '1659622477.294172233',
  deleted: false,
  evm_address: null,
  expiration_timestamp: null,
  file_id: '0.0.1051',
  max_automatic_token_associations: 0,
  memo: '',
  obtainer_id: null,
  permanent_removal: null,
  proxy_account_id: null,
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
};

export const defaultErrorMessageText = 'Set to revert';

export const defaultErrorMessageHex =
  '0x08c379a00000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000000d53657420746f2072657665727400000000000000000000000000000000000000';
