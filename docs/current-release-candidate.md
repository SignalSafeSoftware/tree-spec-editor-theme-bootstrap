# Current release preparation: @signalsafe/tree-spec-editor-theme-bootstrap 0.3.22

Compatible CSS-only layout patch. Card-body and choice-inspector insets shrink
proportionally in narrow containers to preserve native select text at 200% text.
Wide-panel insets, flush bodies, semantic classes and the stylesheet export remain
unchanged. Playwright is development-only regression tooling.

Required CI checks install the normal packed artifact and run real Chromium
choice-header and Info-table checks at 320, 430 and 1280 pixels with 100% and 200%
text. Unit coverage continues to verify the harness failure paths independently.
The historical 0.3.21 archive and `release-artifact.json` seal remain unchanged.
This candidate requires its own reviewed archive approval before any future
publication; the retained historical seal deliberately blocks publishing it.
No registry publication, tag, host pin update or host adoption is included here.

## Historical 0.3.21 release preparation

Compatible CSS-only quality patch based on published 0.3.20. The duplicate choice-toggle selector is consolidated with identical declarations. A committed npm lockfile enables complete dependency analysis. CI jobs have explicit time limits.

That earlier preparation recorded publication authorization for its own request. Retain the existing immutable-tag OIDC publisher and exact archive seal. Verify tests, coverage, smoke, layout checks, remote analysis, and registry bytes before dependent adoption.

# Current npm release: @signalsafe/tree-spec-editor-theme-bootstrap 0.3.9

The trusted-publishing migration prepares patch `0.3.9` under immutable
GitHub tag `v0.3.9`. Current release and authentication instructions are in
[RELEASING.md](../RELEASING.md); the migration uses GitHub Actions OIDC rather than
a permanent npm publishing token. Runtime exports and dependency ranges are
unchanged by this patch. Host adoption and Python releases remain independent.

The release workflow is the source of publication evidence. This documentation
follow-up does not reseal or republish an immutable package archive or move a tag.

## Historical release and state record

The previous snapshot below is retained for context; its version and publication
status statements apply to that earlier snapshot.

### Release candidate: @signalsafe/tree-spec-editor-theme-bootstrap 0.3.8

The published baseline is 0.3.7. This compatible CSS-only release reconciles existing choice-inspector, modal, information-panel and toolbar spacing changes while preserving current responsive wrapping and the shared browser layout regression helper. It supports semantic classes emitted by editor 0.5.0 and existing compatible editors; the public stylesheet entry is unchanged.

The normal packed stylesheet, smoke check and browser layout checks must pass at narrow and wide widths, including enlarged text. The actual host remains responsible for its surrounding page layout. No JavaScript runtime, host dependency, Bootstrap JavaScript or new theme is added.

Source reconciliation preserves original dirty work separately and retains stronger upstream checks. Existing CI verifies the exact `release-artifact.json` digest on an immutable matching `v*` tag before registry publication. See [release instructions](../RELEASING.md). Candidate metadata alone does not imply registry publication or host adoption.
