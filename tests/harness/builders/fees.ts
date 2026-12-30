// SPDX-License-Identifier: Apache-2.0

import { Hbar, HbarUnit } from '@hiero-ledger/sdk';

import constants from '../../../src/relay/lib/constants';

export const calculateTxRecordChargeAmount = (exchangeRateIncents: number): number => {
  const txQueryCostInCents = constants.NETWORK_FEES_IN_CENTS.TRANSACTION_GET_RECORD;
  const hbarToTinybar = Hbar.from(1, HbarUnit.Hbar).toTinybars().toNumber();
  return Math.round((txQueryCostInCents / exchangeRateIncents) * hbarToTinybar);
};

export const estimateFileTransactionsFee = (
  callDataSize: number,
  fileChunkSize: number,
  currentNetworkExchangeRateInCents: number,
): number => {
  const fileCreateTransactions = 1;
  const fileCreateFeeInCents = constants.NETWORK_FEES_IN_CENTS.FILE_CREATE_PER_5_KB;

  // The first chunk goes in with FileCreateTransaciton, the rest are FileAppendTransactions
  const fileAppendTransactions = Math.floor(callDataSize / fileChunkSize) - 1;
  const lastFileAppendChunkSize = callDataSize % fileChunkSize;

  const fileAppendFeeInCents = constants.NETWORK_FEES_IN_CENTS.FILE_APPEND_PER_5_KB;
  const lastFileAppendChunkFeeInCents =
    constants.NETWORK_FEES_IN_CENTS.FILE_APPEND_BASE_FEE +
    lastFileAppendChunkSize * constants.NETWORK_FEES_IN_CENTS.FILE_APPEND_RATE_PER_BYTE;

  const totalTxFeeInCents =
    fileCreateTransactions * fileCreateFeeInCents +
    fileAppendFeeInCents * fileAppendTransactions +
    lastFileAppendChunkFeeInCents;

  const estimatedTxFee = Math.round(
    (totalTxFeeInCents / currentNetworkExchangeRateInCents) * constants.HBAR_TO_TINYBAR_COEF,
  );

  return estimatedTxFee;
};
