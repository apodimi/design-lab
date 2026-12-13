# Workspace and component handoff

Keep project-specific exploration under the gitignored `.design-lab/` directory. Create the subfolders that have material; do not populate empty scaffolding merely to match this example.

```text
.design-lab/
  brief/       # brief, constraints and feedback carried forward
  research/    # observed references, source links and decision notes
  assets/      # working copies, downloads, generated media and font notes
  previews/    # one directory per direction, with its styles and interactions
  tools/       # project-specific intake, comparison or audit tooling
  reviews/     # screenshots, exports and requested audit PDFs
  handoff/     # selected direction, component/data/behavior map and entry points
```

The preview navigator is presentation infrastructure, separate from product components. Keep generated dependencies, caches and temporary exports under this workspace as well. If the project already uses an equivalent convention, reuse it only when the user asks; state its location and make sure generated material is ignored. Never relocate existing user files solely to enforce this convention.

Use [asset retention and cleanup](asset-retention.md) to keep this workspace bounded. Generation and copying should have a purpose and a retention outcome; after a direction is retired or migration is verified, remove eligible temporary material rather than preserving every build, capture and working copy indefinitely. Preserve the selected assets and decision record.

## Define the boundaries before accumulating interactions

Name the major product components by responsibility: for example Header, Directory, ShopCard, Map and Footer. These are examples, not mandatory sections. Keep repeated cards and shared navigation visually consistent. Store representative records in reusable data files or clearly separated data structures, instead of duplicating them in markup and controllers.

Give each interactive component an explicit owner for its state, events and resources. A directory can own query, selected category, list/map view and selected record; its map receives the visible records and selection, then emits selection changes. Do not have unrelated components exchange state through global variables or rely on document-wide selectors. Small component-scoped JavaScript remains appropriate in HTML exploration; no homemade framework is needed.

For the selected direction, write a concise `handoff/components.md` (or extend the project’s equivalent note) that records:

| Boundary | Record |
| --- | --- |
| Component | Purpose, child components and repeated patterns |
| Inputs | Data shape and representative content source |
| State/events | User actions, transitions and component ownership |
| Behavior | Relevant loading/empty/error states, keyboard and reduced motion |
| Dependencies | Existing primitives/library candidates and justified custom logic |
| Migration | Target framework and where this component belongs in the application |

Document behavior demonstrated in the prototype, not speculative APIs or invented features. Update this map when feedback changes the selected design; do not maintain a large specification for every rejected direction.

## Research implementation options

Before building a substantial widget or interaction, identify what the actual stack already provides. Inspect the application’s existing primitives/dependencies, then research maintained candidates using official documentation and a working example where practical. Relevant examples include accessible dialogs/navigation, carousels, React/Vue map bindings, animation orchestration, file export and persistence. A visual reference or a component gallery alone does not establish that its implementation fits this project.

Compare the factors that matter to the component: framework/version and SSR compatibility, accessibility and input methods, maintenance, license, bundle/runtime implications and integration effort. Favor one coherent solution over overlapping libraries. Keep a short decision in the component handoff: reuse/install/custom, the evidence, what it replaces and why any custom logic remains. A tiny native helper or project-specific SVG is not a reason to add a dependency. Request authorization for installations when it has not already been given.

## Convert the selected behavior

Use the existing application stack, or the user’s selected framework. Convert markup and interactions together: props and local state, event handlers, refs for measured artwork/maps, and effects/lifecycle hooks with cleanup. Preserve semantic server content, usable links and metadata. Keep application code and runtime assets in the application’s normal source folders once implementation is authorized; the ignored workspace remains exploration material.

A Vue component with its old global script attached, or JSX rendered beside a document-wide controller, is still a prototype wrapper. Verify component boundaries and real journeys: navigation, search/filter selection, opening details, gallery controls, browser reload, keyboard, mobile and reduced motion as relevant. Keep the approved visual design stable through the conversion.
