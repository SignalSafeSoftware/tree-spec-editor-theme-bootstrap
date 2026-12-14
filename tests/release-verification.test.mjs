import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { verifyArchive, verifyDefaultRevision, verifyRelease } from '../scripts/verify-release.mjs';

const revision = 'a'.repeat(40);

test('release identity rejects stale, shortened and malformed Git revisions', () => {
    assert.doesNotThrow(() => verifyDefaultRevision(revision, revision));
    assert.throws(() => verifyDefaultRevision('b'.repeat(40), revision), /current Git default/);
    assert.throws(() => verifyDefaultRevision('a', revision));
    assert.throws(() => verifyDefaultRevision(revision, 'invalid'));
});

test('exact approved archive verifies all metadata and appends its single output', () => {
    const root = mkdtempSync(join(tmpdir(), 'tree-theme-release-'));
    try {
        const name = '@signalsafe/example';
        const version = '1.2.3';
        const filename = 'signalsafe-example-1.2.3.tgz';
        const archive = Buffer.from('test-only archive bytes');
        const expected = { name, version, sha256: createHash('sha256').update(archive).digest('hex') };
        const packed = { name, version, filename };
        const packFile = join(root, 'pack.json');
        const output = join(root, 'output');
        writeFileSync(join(root, filename), archive);
        writeFileSync(join(root, 'release-artifact.json'), JSON.stringify(expected));
        writeFileSync(packFile, JSON.stringify([packed]));
        verifyArchive(root, packFile, 'v1.2.3', output);
        verifyRelease(['archive', packFile, 'v1.2.3', output], root);
        assert.equal(readFileSync(output, 'utf8'), `archive=${filename}\narchive=${filename}\n`);
        for (const changed of [{ name: '@other/example' }, { version: '1.2.4' }, { filename: 'other.tgz' }]) {
            writeFileSync(packFile, JSON.stringify([{ ...packed, ...changed }]));
            assert.throws(() => verifyArchive(root, packFile, 'v1.2.3', output));
        }
        writeFileSync(packFile, JSON.stringify([packed]));
        assert.throws(() => verifyArchive(root, packFile, 'v1.2.4', output));
        writeFileSync(join(root, filename), 'modified bytes');
        assert.throws(() => verifyArchive(root, packFile, 'v1.2.3', output));
        assert.equal(readFileSync(output, 'utf8'), `archive=${filename}\narchive=${filename}\n`);
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
});

test('release modes preserve direct CLI validation and reject unknown commands', () => {
    const script = fileURLToPath(new URL('../scripts/verify-release.mjs', import.meta.url));
    verifyRelease(['identity', revision, revision]);
    assert.throws(() => verifyRelease(['unknown']), /Expected identity or archive/);
    execFileSync(process.execPath, [script, 'identity', revision, revision]);
    assert.throws(() => execFileSync(process.execPath, [script, 'identity', revision, 'b'.repeat(40)], { stdio: 'pipe' }));
    execFileSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(script)})`]);
});
