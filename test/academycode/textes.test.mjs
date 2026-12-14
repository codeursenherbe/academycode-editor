import test from 'node:test';
import assert from 'node:assert/strict';
import {CLES, t} from '../../src/lib/academycode/textes.mjs';

test('français et anglais ont les mêmes clés', () => {
    assert.deepEqual(CLES.en, CLES.fr);
});

test('sans ?locale= le français, avec ?locale=en l’anglais (libellés de scratch-l10n cités à l’identique)', () => {
    assert.equal(t('verifier'), 'Vérifier mon projet');
    globalThis.location = {search: '?locale=en'};
    assert.equal(t('verifier'), 'Check my project');
    assert.equal(t('cacher'), 'Hide the instructions');
    assert.match(t('ecartNiveau', {score: 5, enfant: 2, machine: 3}), /^With a score of 5/);
    globalThis.location = {search: '?locale=en-GB'};
    assert.equal(t('pleinEcran'), 'Full screen');
    globalThis.location = {search: '?locale=fr'};
    assert.equal(t('pleinEcran'), 'Plein écran');
});
