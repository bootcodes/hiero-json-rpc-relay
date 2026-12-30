// SPDX-License-Identifier: Apache-2.0

import { type SDKClient } from '../../../src/relay/lib/clients/sdkClient';
import type HAPIService from '../../../src/relay/lib/services/hapiService/hapiService';

export interface SdkClientProvider {
  getSDKClient(): SDKClient;
}

export const asSdkClientProvider = (service: HAPIService): SdkClientProvider => service as unknown as SdkClientProvider;
