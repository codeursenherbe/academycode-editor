import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import messagesFr from '../../src/lib/academycode/messages-fr.mjs';

const l10n = createRequire(import.meta.url)('scratch-l10n/locales/editor-msgs.js');
const {fr, en} = l10n.default || l10n;

test('la fenêtre de suppression est entièrement en français', () => {
    const source = readFileSync(new URL(
        '../../src/components/delete-confirmation-prompt/delete-confirmation-prompt.jsx', import.meta.url), 'utf8');
    const ids = [...source.matchAll(/id: '(gui\.gui\.[^']+)'/g)].map(m => m[1]);
    assert.equal(ids.length, 6);
    for (const id of ids) assert.notEqual(messagesFr[id] ?? fr[id], en[id], id);
});
