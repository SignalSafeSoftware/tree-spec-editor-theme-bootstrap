# Complete package verification

This package ships declarative CSS and has no JavaScript runtime or peer dependencies.
Its authored smoke, browser-layout and release-verification tools are executable
JavaScript and remain eligible for coverage. `npm run test:coverage` requires 100%
line, branch and function coverage and writes `coverage.lcov`; Sonar indexes all
five owning scripts as source. Tests and their fake browser remain test inputs.
The existing real Chromium checks exercise the normal installed archive at 320,
430 and 1280 pixels, normal/enlarged text, enabled/disabled choices and Draft/Published
Info rows. Unit failure cases supplement these browser checks.

CI runs the frozen, pinned npm graph on Node 22 and 24, audits every locked
development/optional/peer dependency at all severities, smoke-checks and dry-packs
the package, and runs the packed Chromium layout regressions. The shared Sonar
verifier is indexed as Python source, tested with 100% statement/branch coverage
and audited through its hash-pinned requirements. `sonar-coverage.json` inventories
all authored executable source against real LCOV/Cobertura records; CSS has no
executable line/condition denominator, while unsupported or missing executable
reports fail verification. No source file is excluded to manufacture coverage.

Coverage artifacts carry their producing checkout revision. CI requires the same
revision before scanning and passes it explicitly as `sonar.scm.revision`. After
analysis, the shared verifier requires the exact successful analysis, matching
before/after branch or PR identity, zero raw uncovered lines/conditions, fully
reviewed hotspots, zero unresolved code issues including Accepted, and explicit
overall/new dependency counts. It also reads every detailed SCA risk page, including
Accepted records and every severity/scope. Missing, denied or incomplete inventories
fail completion. Verification evidence is retained on failure.

The existing `Checks (Node 22)` and `Checks (Node 24)` jobs require every owning
check and complete trusted analysis; skipped or unknown analysis cannot qualify.
Tags must point to the current Git default revision before analyzing that default
branch. The existing immutable-tag publisher runs only after full completion and
still requires the exact approved archive name, version, tag, filename and SHA256.
`scripts/verify-release.mjs` owns those assertions, including negative tests.

The historical `release-artifact.json` remains unchanged and refers to 0.3.21;
the existing 0.3.22 preparation therefore remains unpublished and deliberately
fails that historical publication seal. This verification change does not update
the package version, change CSS, create a tag, publish an archive or update hosts.
The parent task independently reviews hosted qualification, merges the PR and
checks the actual merged default-branch analysis.
