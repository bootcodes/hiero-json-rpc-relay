// SPDX-License-Identifier: Apache-2.0

import fs from 'node:fs';
import path from 'node:path';

import { expect } from 'chai';
import pino from 'pino';
import { Registry } from 'prom-client';
import sinon from 'sinon';

import { Relay } from '../../../src/relay/lib/relay';
import manifest from '../../acceptance/domains.json';
import { asRelayInternals } from '../../harness/stubs/relayInternals';

// Every registered RPC method must belong to exactly one acceptance domain, so that every
// method has a home suite and test impact analysis can map a method to a single CI group.
describe('Acceptance domain manifest', function () {
  let registeredMethods: string[];

  before(async function () {
    const relayInternals = asRelayInternals(Relay.prototype);
    sinon.stub(relayInternals, 'ensureOperatorHasBalance').resolves();
    sinon.stub(relayInternals, 'waitForMirrorNode').resolves();
    const relay = await Relay.init(pino({ level: 'silent' }), new Registry());
    registeredMethods = [...relay.rpcMethodRegistry.keys()];
  });

  after(function () {
    sinon.restore();
  });

  const manifestMethods = Object.values(manifest.domains).flatMap((domain) => domain.methods);

  it('assigns every registered RPC method to a domain', function () {
    const unassigned = registeredMethods.filter((method) => !manifestMethods.includes(method));
    expect(unassigned, 'add these methods to tests/acceptance/domains.json').to.be.empty;
  });

  it('assigns no method to more than one domain', function () {
    const duplicates = manifestMethods.filter((method, index) => manifestMethods.indexOf(method) !== index);
    expect(duplicates).to.be.empty;
  });

  it('lists only methods the relay registers', function () {
    const unknown = manifestMethods.filter((method) => !registeredMethods.includes(method));
    expect(unknown, 'remove these methods from tests/acceptance/domains.json').to.be.empty;
  });
});

// Specs that predate the domain tags. The list may only shrink: tag a spec and remove it here.
// Phase 6 of the test-suite restructuring empties it.
const UNTAGGED_SPEC_ALLOWLIST = [
  'tests/protocol/blockNumber.spec.ts',
  'tests/protocol/call.spec.ts',
  'tests/protocol/chainId.spec.ts',
  'tests/protocol/estimateGas.spec.ts',
  'tests/protocol/feeHistory.spec.ts',
  'tests/protocol/gasPrice.spec.ts',
  'tests/protocol/getBalance.spec.ts',
  'tests/protocol/getBlockByHash.spec.ts',
  'tests/protocol/getBlockByNumber.spec.ts',
  'tests/protocol/getCode.spec.ts',
  'tests/protocol/getLogs.spec.ts',
  'tests/protocol/getStorageAt.spec.ts',
  'tests/protocol/getTransactionByHash.spec.ts',
  'tests/protocol/getTransactionCount.spec.ts',
  'tests/protocol/getTransactionReceipt.spec.ts',
  'tests/protocol/rateLimiter.spec.ts',
  'tests/protocol/rateLimiterRedis.spec.ts',
  'tests/protocol/sendRawTransaction.spec.ts',
  'tests/protocol/transportParity.spec.ts',
  'tests/protocol/web3ClientVersion.spec.ts',
  'tests/server/acceptance/cacheService.spec.ts',
  'tests/server/acceptance/conformityTests.spec.ts',
  'tests/server/acceptance/debug.spec.ts',
  'tests/server/acceptance/equivalence.spec.ts',
  'tests/server/acceptance/erc20.spec.ts',
  'tests/server/acceptance/estimateGasContract.spec.ts',
  'tests/server/acceptance/estimateGasPrecompile.spec.ts',
  'tests/server/acceptance/hbarLimiter.spec.ts',
  'tests/server/acceptance/htsPrecompile/precompileCalls.spec.ts',
  'tests/server/acceptance/htsPrecompile/tokenCreate.spec.ts',
  'tests/server/acceptance/htsPrecompile/tokenManagement.spec.ts',
  'tests/server/acceptance/htsPrecompile_v1.spec.ts',
  'tests/server/acceptance/jsonRpcCompliance.spec.ts',
  'tests/server/acceptance/rateLimiter.spec.ts',
  'tests/server/acceptance/rpc_batch1.spec.ts',
  'tests/server/acceptance/rpc_batch2.spec.ts',
  'tests/server/acceptance/rpc_batch3.spec.ts',
  'tests/server/acceptance/sendRawTransactionExtension.spec.ts',
  'tests/server/acceptance/serverConfig.spec.ts',
  'tests/server/acceptance/sub_tinybar_monetary_precision.spec.ts',
  'tests/ws-server/acceptance/batchRequest.spec.ts',
  'tests/ws-server/acceptance/blockParamObject.spec.ts',
  'tests/ws-server/acceptance/newFilter.spec.ts',
  'tests/ws-server/acceptance/rateLimiter.spec.ts',
  'tests/ws-server/acceptance/subscribe.spec.ts',
  'tests/ws-server/acceptance/subscribeNewHeads.spec.ts',
  'tests/ws-server/acceptance/validations.spec.ts',
];

const REPO_ROOT = path.resolve(__dirname, '../../..');
const ACCEPTANCE_DIRS = ['tests/server/acceptance', 'tests/ws-server/acceptance', 'tests/protocol'];
const DOMAIN_TAG_PATTERN = /@(?:domain|xcut)-[\w-]+/g;

// Mirrors the spec discovery of tests/acceptance-runner.ts: *.spec.ts in the directory and one level below.
function listAcceptanceSpecs(): string[] {
  return ACCEPTANCE_DIRS.flatMap((dir) =>
    fs
      .readdirSync(path.join(REPO_ROOT, dir), { withFileTypes: true })
      .flatMap((entry) =>
        entry.isDirectory()
          ? fs.readdirSync(path.join(REPO_ROOT, dir, entry.name)).map((file) => `${dir}/${entry.name}/${file}`)
          : [`${dir}/${entry.name}`],
      )
      .filter((file) => file.endsWith('.spec.ts') && !file.endsWith('/index.spec.ts')),
  );
}

describe('Acceptance spec tags', function () {
  const knownTags = [...Object.keys(manifest.domains), ...Object.keys(manifest.crossCutting)];
  const specs = listAcceptanceSpecs();
  const tagsOf = (spec: string): string[] => [
    ...new Set(fs.readFileSync(path.join(REPO_ROOT, spec), 'utf8').match(DOMAIN_TAG_PATTERN) ?? []),
  ];

  it('gives every spec outside the allowlist exactly one known domain or cross-cutting tag', function () {
    const violations = specs
      .filter((spec) => !UNTAGGED_SPEC_ALLOWLIST.includes(spec))
      .filter((spec) => {
        const tags = tagsOf(spec);
        return tags.length !== 1 || !knownTags.includes(tags[0]);
      });
    expect(violations, 'tag each spec with one tag from tests/acceptance/domains.json').to.be.empty;
  });

  it('removes a spec from the allowlist once it is tagged', function () {
    const stale = UNTAGGED_SPEC_ALLOWLIST.filter((spec) => specs.includes(spec) && tagsOf(spec).length > 0);
    expect(stale).to.be.empty;
  });

  it('removes a spec from the allowlist once it is deleted', function () {
    expect(UNTAGGED_SPEC_ALLOWLIST.filter((spec) => !specs.includes(spec))).to.be.empty;
  });
});
