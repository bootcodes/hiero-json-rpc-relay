// SPDX-License-Identifier: Apache-2.0

import { type Relay } from '../../../src/relay';

export interface RelayInternals {
  ensureOperatorHasBalance(): Promise<void>;
  waitForMirrorNode(): Promise<void>;
  populatePreconfiguredSpendingPlans(): Promise<void>;
}

export const asRelayInternals = (relay: Relay): RelayInternals => relay as unknown as RelayInternals;
