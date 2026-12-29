// SPDX-License-Identifier: Apache-2.0

import { expect } from 'chai';
import pino from 'pino';
import { Registry } from 'prom-client';
import sinon from 'sinon';

import { Relay } from '../../../src/relay/lib/relay';
import manifest from '../../acceptance/domains.json';
import { asRelayInternals } from '../helpers';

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
