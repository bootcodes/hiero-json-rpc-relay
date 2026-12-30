// SPDX-License-Identifier: Apache-2.0

import { ethers } from 'ethers';

// Randomly generated key
const defaultPrivateKey = '8841e004c6f47af679c91d9282adc62aeb9fabd19cdff6a9da5a358d0613c30a';

export const signTransaction = async (
  transaction: ethers.TransactionRequest,
  key = defaultPrivateKey,
): Promise<string> => {
  const wallet = new ethers.Wallet(key);
  return wallet.signTransaction(transaction);
};
