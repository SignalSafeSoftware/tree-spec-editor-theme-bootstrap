## 0.3.22 — 2026-12-13

- Bound card-body and choice-inspector insets by their containing width so native select values remain readable in narrow panels at 200% text. Wide-panel insets and flush bodies retain their existing values.
- Verify real Chromium layout against the installed normal archive in required CI, including enlarged text and enabled/disabled states.

## 0.3.20 — 2026-12-03

Unify outline action sizes, preserve authored badge foreground colors and highlight selected edges without changing line or arrowhead size. Support transparent wrapped labels and right-aligned start markers.

## 0.3.17 — 2026-12-02

Refresh the exact archive approval metadata for the unified editor theme release. Version 0.3.16 was not published.

# tree-spec-editor-theme-bootstrap 0.3.16 — 2026-12-02

Own the shared graph workspace layout, 25/50/25 columns, fixed panel headers, visible body scrollbars and consistent editor tokens.

# Changelog

## 0.3.21 — 2026-12-03

- Consolidate the choice-toggle selector without changing its cascade or sizing.
- Commit the dependency lockfile so Sonar can complete dependency analysis, and bound CI jobs.

## [Unreleased]

## [0.3.8] - 2026-11-15

### Changed

- Reconcile existing choice-inspector spacing, information panels, modal and toolbar styling while retaining upstream responsive wrapping and shared layout-test helpers.
- Keep the theme CSS-only and compatible with the editor 0.5.0 `EdgesPanel` export migration; no alternate theme or host-specific screen styling is introduced.

## [0.3.7] - 2026-10-21

### Changed

- Preserve Step 5 responsive choice header/action wrapping, proportional nested insets, fixed information-table layout and long-value wrapping. Add package-owned narrow-width and enlarged-text layout verification.
- Refresh current README, release preparation and package compatibility documentation.

Prompt nodes use the shared outlined question-bubble icon beside their key, with a Prompt tooltip and accessible label.

Style expandable node/choice outlines, keyboard focus, and selection-based inspector alignment.

Align graph-outline chevrons, duplicate/add/delete actions and child-choice icons with the slide editor. Duplication remains an optional host action.

## 0.3.18 (local, unreleased)

- Add bounded, wrapping canvas edge labels positioned in separate routing lanes.

- Make canvas edge-label backgrounds transparent by default.

- Align graph icon artwork to the content/slide editors’ 1rem size with 1.5rem action targets.
