# Dependency security

Maintainer: SignalSafeSoftware repository owners. Review this baseline monthly and
when workflows, package managers, default branches or publishing methods change.

## Protection baseline

- Dependabot alerts, dependency graph and automatic security updates are enabled.
- `.github/dependabot.yml` schedules version updates for the repository's owned
  manifests and workflows. Keep documented compatibility ignores; a major upgrade
  requires its normal coordinated migration.
- Every pull request runs `Dependency review`: GitHub dependency review (new high/critical vulnerabilities in runtime, development and unknown scopes).
- The default branch (`main`) uses the `Dependency protection`
  repository ruleset: pull requests, resolved conversations and required checks;
  deletion and force pushes are blocked. No routine bypass is configured.
- Independent review is required where the project's contribution instructions
  require it. The ruleset does not require an unavailable second maintainer's
  approval in this single-maintainer organization.

## Required check contexts

- `Checks (Node 22)`
- `Checks (Node 24)`
- `Dependency review`
- `Smoke package (Node 22)`
- `Smoke package (Node 24)`

These names match GitHub Actions check contexts. After a workflow/job rename,
update the ruleset in repository Settings → Rules before relying on the new name.
Keep required workflows eligible for every pull request to the protected branch;
workflow-level path filters can otherwise leave required checks pending forever.

## Handling dependency updates

Inspect the release notes and dependency diff. Merge only after the required and
applicable checks pass. Major versions, peer/runtime changes and documented
compatibility exceptions require review and relevant integration verification;
no blanket Dependabot auto-merge is configured. Vulnerability alerts can exist
before a patch is available; enabling protection does not resolve that backlog.
Do not dismiss an alert merely to obtain a passing check.

## npm publishing

Publishing uses the configured GitHub Actions trusted publisher and short-lived
OIDC credentials. A successful tagged OIDC publication was verified during the
November 2026 migration. npm publishing jobs do not read `NPM_TOKEN` or
`NODE_AUTH_TOKEN` secrets. Keep registry-install credentials separate from
publishing and never restore a permanent publish token as a fallback.

## Complete package and analysis verification

The existing required `Checks (Node 22)` and `Checks (Node 24)` contexts require
successful package and smoke verification, real packed-artifact Chromium layout
checks and eligible Sonar analysis. Package verification installs the frozen lock
with lifecycle scripts disabled and runs `npm audit --package-lock-only
--include=dev --include=optional --include=peer --audit-level=info`. Failed or
skipped required prerequisites fail the checks. Fork pull requests keep secrets
isolated; tag analysis is skipped. The existing tag-only publication trigger,
historical exact archive seal and permissions are unchanged.

The `Packed theme layout (Chromium, Node 24)` job installs the locked Playwright
Chromium with supported system fonts, creates the normal archive, installs it
with strict peer validation and disabled lifecycle scripts into a disposable
consumer, and runs both owning layout scripts against that installed CSS.
Nonempty case receipts are required, so a no-op CLI cannot count as success.
The unit adapter separately tests browser harness control flow; it does not
establish actual browser geometry. Current local 0.3.22 candidate verification
records the real layout cases. The unchanged historical 0.3.21 archive's narrow
200% select-text failure remains provenance, not a candidate pass.

This CSS-only package owns one npm manifest and lockfile with pinned development
Playwright and its matching core dependency. There are no production, optional,
peer or nested-example dependencies, other-language manifests or JavaScript
runtime. Full-lock audits include all dependency severities and scopes. The npm
feed does not establish a complete Sonar dependency inventory: vulnerability,
malicious-package and license-policy risks need separate provider review. The PR
dependency-review high-severity threshold and disabled license check remain
unchanged; no prohibited-license policy is invented here.

Sonar analyzes all owned CSS and package/CI configuration using the existing
`SignalSafeSoftware_tree-spec-editor-theme-bootstrap` project and existing
`PACKAGES_SONAR_TOKEN` secret name. The four scripts exclusively implement the
packed-CSS smoke and browser layout regression harnesses and are classified as
tests with their test support. Their executable Node tests retain 100% line,
branch and function requirements. CSS has no executable LCOV model; no fabricated
coverage or source exclusion is introduced. Dependencies, coverage and generated
directories are outside the explicit owned input roots. Fresh exact-revision
Sonar code issues, hotspot review and SCA evidence remain separate completion
checks; missing private metadata is unknown, not zero.
