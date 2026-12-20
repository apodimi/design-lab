# Interactive design presentation

## Presentation pattern

Show a complete readable interface filling the browser viewport edge to edge, with a floating navigator centered near the bottom. Use a dark surface when it provides appropriate separation from the preview. The navigator has a short preview note when useful, a previous arrow, a current/total counter with a descriptive title, a next arrow, and an "Από την αρχή" (restart) control.

This establishes the presentation mechanism, not the product's visual style. Match the design proposals to the brief. Localize presentation labels to the user's language; Greek labels below are examples.

The optional [preview shell](preview-shell.md) implements these presentation mechanics for standalone, same-origin pages. Adapt it to the host project where useful. Its example pages demonstrate the shell only and are not design proposals to present as finished work.

## Preview behavior

For journeys involving multiple views, offer a compact flow map or list of screens and transitions accessible from the navigator or its details panel. Clicking an available step opens the corresponding screen/state; clearly mark simulated, unavailable or partial steps. Distinguish alternative directions from steps within a journey. Include meaningful success, empty, loading, error and permission states when applicable, not a blanket list for every view. The default preview stays full size. The map is a review aid and must not imply unimplemented backend behavior.

A flow map is useful when it helps a reviewer see the experience, not merely read a list of page names. Make the main route and decision branches understandable at a glance and, when practical, show actual screen previews or meaningful visual identifiers. Let each available item open the correct screen or state, preserving relevant demo context, and clearly distinguish implemented, simulated and planned items. Avoid links that silently lead to an unrelated screen or imply a missing state exists. Check the map itself on desktop and mobile: can a reviewer identify where they are, what happens next, and open the relevant view? Use a simpler list when the scope or accessibility makes a visual map less useful.

When substantial multidisciplinary review is in scope, make a concise per-view coverage summary available alongside the map. Show relevant design, accessibility, structure, search/AI visibility, security and functional concerns with evidence and status as described in [team and flow review](team-flow-review.md). Link findings to their view or journey. A not-applicable status needs a short reason; an unexamined item remains outstanding. Do not expose confidential data or give a percentage claiming comprehensive assurance.

- Render one proposal or preview step at a time, large enough to judge typography, spacing and hierarchy. Support scrolling for content taller than the viewport.
- Use the full browser width and at least the full viewport height for the default preview. Remove default body margins and avoid presentation-level max-width wrappers, outer padding, cards, browser/device frames or fixed-height inset scroll containers. The proposed product may retain its own intentional content widths and spacing.
- If an iframe is needed for isolation, make it borderless and fill the available viewport without a surrounding frame. Keep the navigator floating above the preview; do not shrink the page into a panel to make room for it. Provide bottom scroll clearance so the final content remains reachable above the navigator.
- Do not add a separate presentation masthead or a full-width bottom tray that reduces the proposal's viewport. Put lab branding, research and secondary controls in the floating navigator or its details panel. Keep explicit full-page preferences through proposal changes and later revisions.
- Keep the navigator visible near the bottom and centered on desktop. Include previous/next controls and a label such as "2 / 3 · Η επιχείρηση στο επίκεντρο" so the current item is clear.
- Use descriptive names for proposals. If navigation switches between design alternatives, say so. If it switches between screens or flow steps, label those accordingly. Distinguish presentation navigation from progress indicators inside the product being demonstrated.
- Make the restart control return to the first preview item and reset preview-owned demo state predictably. Preserve review comments, saved elements and the chosen direction. Do not clear unrelated application data.
- Support keyboard activation, accessible button names and visible focus. Arrow-key shortcuts, if included, must not interfere with typing in fields.
- Make the navigator responsive, respect device safe areas, and reserve enough space that it does not cover content or form actions. Maintain readable labels and practical touch targets on mobile.
- Keep the navigator visually separate from the proposed product interface. It is presentation chrome, not an element to add to the final product.
- Where a flow is demonstrated, make its primary actions work with realistic local demo data. State the actual demo limits accurately; do not imply backend persistence or integrations that do not exist.

## Navigator controls and review

Keep the main bar compact: previous/next arrows, proposal name and current/total counter, Desktop/Mobile viewport controls, "Επιλέγω αυτή", and an entry point for "Λεπτομέρειες & feedback". Place restart and secondary tools in the expanded panel when needed to prevent crowding. Adapt placement on narrow screens while retaining access to all controls.

- **Desktop / Mobile:** Desktop uses the full available browser viewport. On a narrow browser, the default preview naturally responds to that width. Only explicit Mobile simulation on a wider browser may constrain the preview to a mobile width; do not add a decorative device frame. Make the content respond to the selected width rather than scaling down a desktop screenshot. Returning to Desktop restores the full-page preview.
- **Why this design:** open a panel with the proposal's rationale, palette and functional color roles, typography and linked research references.
- **Compare:** when there are multiple proposals, allow selection of two for side-by-side comparison at usable desktop widths. At narrow widths, offer an understandable stacked or toggle view. Label both proposals and attach feedback to the correct one.
- **Feedback:** provide "Μου αρέσει" and "Θέλει αλλαγές" with a comment field scoped to the current proposal. Make the saved status visible.
- **Keep elements:** allow recording elements from individual proposals, for example typography from A and navigation from B. Keep this as review intent; do not silently merge designs or claim a combined implementation exists.
- **Choose a direction:** "Επιλέγω αυτή" marks the current proposal as selected, with an explicit visible state. Allow changing that choice. Selection identifies the direction to develop; it does not authorize deployment or publication.

Keep review state keyed by stable proposal identifiers so navigation, viewport switching, comparison and demo restart do not lose it. For a local standalone preview, persist comments, kept elements and the selected direction in local browser storage with an appropriate project/version key. Explain that this stays in the current browser and is not automatically sent to the agent. Provide a copy or export action for the review summary so the user can share it in the conversation. Handle unavailable storage gracefully without claiming persistence succeeded.

Provide a way to revisit and edit recorded feedback and kept elements. Avoid adding backend services or external data writes solely for presentation controls unless the user requests them.

## Research and comparison

For each direction, provide a concise name, the reason it fits the audience and task, and the references informing it. Explain useful differences between alternatives, such as hierarchy, navigation, density, typography or palette. Color swaps alone are not distinct design directions.

Keep supporting research available in an accompanying note or an accessible details view without crowding the full-size design preview. Use links to specific examples actually inspected, and distinguish unverified suggestions from inspected references.

The reference lock should remain recognizable in the rendered proposal. Apply the [research quality checks](research-quality.md) to visual differences as well as the interaction checks below; working controls alone do not establish that the designs fulfill the brief.

## Verification

Inspect the rendered preview at desktop and mobile widths. Confirm the default preview fills the browser width and height without presentation-level gutters or a boxed container, and that returning from Mobile simulation or comparison restores that layout. Exercise previous, next, endpoint behavior and restart; check the counter and title match the visible item. Verify viewport switching, details, comparison when available, feedback, kept elements, direction selection and review summary copy/export. Check review state survives navigation and demo restart, and reload when persistence is supported. Verify demonstrated primary actions, focus visibility and that the navigator does not obstruct content. Report any verification that could not be completed.
