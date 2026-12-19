# Development rules

## Scope

`@signalsafe/tree-spec-editor-theme-bootstrap` is CSS only: tokens and styles for the semantic `graph-editor-*` class names emitted by `tree-spec-editor` and `tree-spec-editor-react`. It has no JavaScript runtime.

- Every class a package emits needs a rule here; every rule here needs a class that a package emits. Remove stale selectors when a class is removed.
- Do not depend on Bootstrap itself; use the token layer in `src/tokens.css`.
- Register new files in `styles.css` and in `scripts/smoke-package.mjs`.

## Quality gates

Run `node scripts/smoke-package.mjs` and `npm pack --dry-run` for every change. Check new states (expanded, collapsed, disabled, focused) in a host before releasing.

## Releases

Bump `package.json` with every stylesheet change and follow `.codex/skills/ecosystem-release/SKILL.md`. Never tag, publish or push without explicit user approval.

<!-- shared-sonar-policy:start -->

## Required Sonar and dependency verification

Before completing package code, configuration or dependency changes, read and
follow the
[shared Sonar code and dependency audit](.codex/skills/sonar-code-audit/SKILL.md).
This is a required completion and merge check, even when CI and the quality
gate pass.

Use fresh evidence for the final revision and inspect code issues, security
hotspots and the separate dependency-risk inventory, including new advisories
against unchanged dependencies. Cover owned languages/manifests and
direct/transitive production/development dependencies. Reconcile repository and
provider inventories. Require zero unresolved actionable findings/risks and 100%
overall/new coverage for eligible owned authored executable code, including
scripts/examples and nested languages. Enforce raw uncovered counts and complete
inventories in CI; a runtime-only report or rounded badge is insufficient. Fix
all in-scope findings or record an evidence-backed, properly reviewed false-positive
or safe disposition; Accepted genuine risk remains incomplete. Explicitly report remaining
risks and unavailable verification. Preserve stronger existing gates and run the
owning package's required checks. A skill instruction or passing gate does not
establish that the actual findings were reviewed.

Enforce the shared OIDC publication policy in required CI and every eligible
publication path. Reject token fallbacks and unexpected/wildcard/obsolete trusted
publishers. Publishing requires a complete reviewed registry inventory no older
than seven days; recorded evidence is not a live registry query. Keep archived
and RuleAtlas repositories excluded and preserve stronger package requirements.
<!-- shared-sonar-policy:end -->

## Generated code

When preparing a commit, reviewing generated files or changing generation or artifact tracking, follow [Generated code hygiene](.codex/skills/generated-code-hygiene/SKILL.md).
