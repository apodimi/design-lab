# Optional standalone preview shell

Use this when local HTML pages are a suitable presentation surface. For an existing application, use its stack and reuse only the mechanics that fit. The starter has no dependencies, third-party media or product theme.

## Set up

1. Copy `assets/preview-shell/` into `.design-lab/previews/` inside the project. Add `.design-lab/` to the project’s `.gitignore` without replacing existing entries; keep all case-specific preview assets and outputs under that workspace.
2. Replace the entries in `config.js` with the actual proposals. Set a project/version-specific `storageKey` and stable direction IDs. Provide local page URLs, names, rationale, tradeoffs, palette roles, typography and inspected references as appropriate.
3. Build the actual project pages independently. Replace the two clearly labeled shell examples; they are wiring demonstrations, not researched design directions. Remove the example file from the deliverable if unused.
4. Include `preview-bridge.js` in each proposal page using the correct relative path. It adds bottom scroll clearance that follows the floating navigator's actual height. When opened alone, the bridge leaves the page unchanged. Review product-owned fixed actions separately so they do not overlap the navigator.
5. Translate the shell's HTML labels and JavaScript status text to the user's language. Set the document language in `index.html` and any proposal pages.
6. Serve the directory over local HTTP, using an available project server or a static server such as `python3 -m http.server 5173`. Open the shell's `index.html`; `file://` is not supported.

Do not copy the example's typography or layout into the product by default. Keep customer assets, facts and preferences in the project.

## Configuration and behavior

`config.js` assigns `window.DESIGN_LAB` with a `title`, unique `storageKey` and nonempty `directions` array. Each entry requires `id`, `name` and `url`. Optional fields are `rationale`, `tradeoff`, `typography`, `palette: [{role, color}]` and `references: [{title, url, note}]`. IDs use letters, digits, underscores and hyphens. URLs for proposals must share the shell's origin. Reference links may be HTTP(S), including local supporting documents.

The shell displays one page edge to edge, with floating previous/next controls, a counter, Desktop/Mobile simulation and selection. Its dialog contains rationale, comparison, per-direction feedback, kept elements, restart and copy/export. On narrow screens comparison stacks labeled pages. Review state is keyed by stable IDs and saved locally. If storage is unavailable, the UI says the review is session-only and still permits export.

Restart returns to the first direction, clears comparison, restores Desktop and reloads the preview page. It preserves review state and does not erase proposal-owned storage. Demo pages that persist their own state must define and document their own reset behavior.

The bridge accepts clearance messages only from its same-origin parent. The shell checks both the sender and origin for bridge handshakes. No keyboard shortcuts are captured inside the product; product widgets retain their own arrow keys. Selection and export do not publish anything or send feedback to the agent.

## Verify after adapting

Follow [presentation verification](presentation.md#verification), including feedback persistence across reload, export, storage failure, compare and restoring the full-page layout. Exercise the project's primary journey in the actual proposal pages. Test the narrowest supported width and use rendered inspection to judge content, cropping and hierarchy; shell controls passing is not evidence that the designs fulfill the brief.

The repository's `scripts/check-preview.mjs` exercises the shell in Chromium using Playwright. The Preview shell GitHub Actions workflow installs the test dependency in the runner, runs the check and uploads screenshots and the exported review as artifacts. For local checks, use an existing compatible Playwright installation or install the test dependency in a disposable checkout. Preview users do not need Playwright or Node to run the static shell.
