import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function verifyDefaultRevision(revision, defaultRevision) {
    assert.match(revision, /^[a-f0-9]{40}$/);
    assert.match(defaultRevision, /^[a-f0-9]{40}$/);
    assert.equal(revision, defaultRevision, 'Release analysis must use the current Git default revision');
}

export function verifyArchive(packageRoot, packFile, refName, outputFile) {
    const expected = JSON.parse(readFileSync(join(packageRoot, 'release-artifact.json'), 'utf8'));
    const [packed] = JSON.parse(readFileSync(packFile, 'utf8'));
    assert.equal(packed.name, expected.name);
    assert.equal(packed.version, expected.version);
    assert.equal(refName, `v${expected.version}`);
    assert.equal(packed.filename, `${expected.name.slice(1).replace('/', '-')}-${expected.version}.tgz`);
    const archive = readFileSync(join(packageRoot, packed.filename));
    assert.equal(createHash('sha256').update(archive).digest('hex'), expected.sha256);
    appendFileSync(outputFile, `archive=${packed.filename}\n`);
}

export function verifyRelease(args, packageRoot = root) {
    const [mode, ...values] = args;
    if (mode === 'identity') {
        verifyDefaultRevision(...values);
    } else if (mode === 'archive') {
        verifyArchive(packageRoot, ...values);
    } else {
        throw new Error('Expected identity or archive release verification mode');
    }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
    verifyRelease(process.argv.slice(2));
}
