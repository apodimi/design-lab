# Asset retention and cleanup

Use this guide while generating project material, when a direction is retired, and after a selected design is implemented and verified. The aim is to preserve the product and its reasoning without keeping every temporary artifact. This is agent workflow guidance, not a background cleanup service or a promise to detect every unused asset automatically.

## Give generated material a purpose

Reuse a suitable existing file before downloading, generating or copying another. Keep a single working copy where possible. Capture the page, viewport or interaction needed for a decision rather than repeatedly exporting every screen at full resolution. Replace an obsolete capture when it has no distinct evidential value; preserve a previous comparison only when it explains a consequential decision or regression.

Use the existing project notes or handoff to record ownership and uses for substantial generated material or groups: source, working or generated status, owning direction/component, current references, and whether to retain or regenerate it. Record generation inputs or commands when needed for reproducibility. A short table or grouped note is enough; do not introduce a database, watcher or new dependency merely to track files. Older unclassified files are unknown, not automatically disposable.

Distinguish these outcomes:

| Material | Retention outcome |
| --- | --- |
| Supplied originals, unique source material and irreplaceable working files | Preserve; changing or deleting them requires explicit user authorization. A file under `.design-lab/brief/` is not temporary merely because its parent is ignored. |
| Selected production assets and anything used by an active preview/tool | Preserve while referenced. Keep required font/media licenses, source credits and provenance with the deliverable. |
| Agent-generated caches, intermediate builds, temporary exports and reproducible working copies | Remove when their purpose is complete, they are not in use, and removal is within the authorized task. Retain anything whose regeneration depends on unavailable inputs. |
| Rejected or superseded directions | Keep the decision and why it was rejected, plus a small representative capture only if useful. Remove eligible generated variants and unused working media after the checks below. |
| Feedback, requested audits, regression evidence and final handoff | Preserve the useful current record. Deduplicate regenerable packaging and redundant captures; do not discard an explicitly requested deliverable or the sole proof of a result. |

A decision to use one direction retires alternatives for review; it does not authorize deleting user-owned source material. Do not retain large ZIP backups of every rejected direction as a default substitute for cleanup.

## Review candidates before removal

Scale the review to the material: a temporary file created by this task has clearer ownership than an old asset library.

1. Measure the relevant workspace and group candidates by purpose and bytes. Identify retained material, removal candidates, and uncertain files. For a substantial cleanup, give a concise plan listing the candidate groups, estimated space, preservation reasons and any unresolved dependency checks before deleting. Do not add a new approval gate for ordinary authorized cleanup; ask only when the operation exceeds the existing scope or ownership is uncertain.
2. Check references from application source, HTML, CSS `url()`/imports, templates, route/data files, active previews and local tools. Account for dynamically constructed paths, SVG references and linked files rather than relying on a filename search or missing import alone.
3. Where applicable, check CMS/database media references, seed/import inputs, public URL conventions, exports and runtime filesystem reads. A database-managed asset may have no source-code import. If the necessary content store is unavailable or dynamic references cannot be resolved, retain the affected assets and report the gap.
4. Check whether a preview, development/build process or running/deployed application still uses a candidate. Build output is not always disposable cache: a live server can require its build directory. Use the framework's cleanup convention when appropriate, and never stop a user's process or remove its active output just to reclaim space without authorization.
5. Resolve candidate paths and keep removal inside the identified project-generated workspace. Do not follow symlinks into other directories or prune shared/global caches. Ignored or old files are not proof of safe ownership. Do not use blanket deletion of `.design-lab/`, `assets/` or `reviews/`.

When provenance is uncertain, report the candidate without deleting it. Keep the task focused: permission to improve this skill or open a PR is not permission to clean files from a user's projects.

## Retire material at useful checkpoints

During iteration, discard completed-task scratch output and replace redundant agent-owned screenshots, contact sheets and exports. Keep useful baseline evidence and feedback until the comparison is settled.

After a direction is retired, update the decision note and remove only its eligible generated material that is no longer shared or referenced. Preserve the rationale and essential source links; do not let storage cleanup erase design history.

After an authorized application handoff, first ensure the selected runtime assets are in the application's normal asset structure, references are updated, and the relevant pages/interactions have been verified. Recheck seed/import and optional-tool needs before dropping workspace copies. Production copies do not by themselves prove that all working originals can be deleted.

Prefer purpose-based cleanup at these checkpoints to arbitrary age thresholds. Never leave an automatic schedule, global purge or storage quota behind unless the user requested it.

## Verify and report

After removal, check the selected previews/application routes, required media, licenses and any affected seed/import or export flow. Use checks appropriate to the removed material; do not rebuild an unrelated application just to verify removal of a redundant screenshot. If a necessary check is unavailable, state the limitation and retain dependent material.

Measure before and after the operation. Report which groups were removed, measured space reclaimed, retained uncertain items, and verification performed. Moving files to a local archive or trash is staging, not proof of reclaimed disk space. Do not empty the user's trash or delete backups outside this task.

Keep the cleanup note compact and update any asset/handoff references affected by the removal. Preserve small durable decisions in the project's maintained documentation where available; an ignored workspace should not be the only record needed to resume the project.
