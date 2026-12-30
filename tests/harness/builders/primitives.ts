// SPDX-License-Identifier: Apache-2.0

import crypto from 'crypto';

export const getQueryParams = (params: object): string => {
  if (!Object.keys(params).length) {
    return '';
  }

  return '?'.concat(
    Object.entries(params)
      .map(([key, value]) => `${key}=${value}`)
      .join('&'),
  );
};

export const random20BytesAddress = (addHexPrefix = true): string => {
  return (addHexPrefix ? '0x' : '') + crypto.randomBytes(20).toString('hex');
};

export const toHex = (num: number | bigint | string): string => {
  return `0x${Number(num).toString(16)}`;
};
