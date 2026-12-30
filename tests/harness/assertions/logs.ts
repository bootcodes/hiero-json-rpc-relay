// SPDX-License-Identifier: Apache-2.0

import { expect } from 'chai';

import { numberTo0x, toHash32 } from '../../../src/relay/formatters';
import { type Log } from '../../../src/relay/lib/model';
import { type MirrorNodeContractLog } from '../../../src/relay/lib/types';
import {
  defaultDetailedContractResults,
  defaultDetailedContractResults2,
  defaultDetailedContractResults3,
} from '../fixtures/contractResults';
import { defaultLogs } from '../fixtures/logs';

export interface LogTransactionFixture {
  block_hash: string;
  block_number: number;
  hash: string;
  timestamp: string;
  transaction_index: number;
}

export const expectLogData = (res: Log, log: MirrorNodeContractLog, tx: LogTransactionFixture): void => {
  expect(res.address).to.eq(log.address);
  expect(res.blockHash).to.eq(toHash32(tx.block_hash));
  expect(res.blockHash.length).to.eq(66);
  expect(res.blockTimestamp).to.eq(numberTo0x(Number(tx.timestamp.split('.')[0])));
  expect(res.blockNumber).to.eq(numberTo0x(tx.block_number));
  expect(res.data).to.eq(log.data);
  expect(res.logIndex).to.eq(numberTo0x(log.index));
  expect(res.removed).to.eq(false);
  expect(res.topics).to.exist;
  expect(res.topics).to.deep.eq(log.topics);
  expect(res.transactionHash).to.eq(tx.hash);
  expect(res.transactionHash.length).to.eq(66);
  expect(res.transactionIndex).to.eq(numberTo0x(tx.transaction_index));
};

export const expectLogData1 = (res: Log): void => {
  expectLogData(res, defaultLogs.logs[0], defaultDetailedContractResults);
};

export const expectLogData2 = (res: Log): void => {
  expectLogData(res, defaultLogs.logs[1], defaultDetailedContractResults);
};

export const expectLogData3 = (res: Log): void => {
  expectLogData(res, defaultLogs.logs[2], defaultDetailedContractResults2);
};

export const expectLogData4 = (res: Log): void => {
  expectLogData(res, defaultLogs.logs[3], defaultDetailedContractResults3);
};
