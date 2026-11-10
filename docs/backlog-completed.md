# Completed backlog archive: Impostr

Historical task specifications and outcomes, not an executable queue. Active work
is in [BACKLOG.md](../BACKLOG.md); operating rules are in [AGENTS.md](../AGENTS.md).

## Earlier Impostr v1 batch context

- Base branch: origin/v1
- Sprint branch: v1
- Work branch: feature/impostr-v1
- Final PR: feature/impostr-v1 → development (human merge)
- Version control: GitHub

## Archived operating notes

Product and security contracts: `PROJECT.md`. Setup, focused checks, selective
review, permissions and Git limits: `AGENTS.md`. Full previous task specifications,
owner decisions and attempt/delivery evidence: [backlog history](backlog-history.md).
The earlier simplification changed no IDs, task order, dependencies, readiness or budgets.
The owner-requested runner preparation below promotes the already approved split
after source proof and applies its approved consumer dependency rewiring.

Markers: `[-]` draft/deferred; `[ ]` owner-approved ready; `[~]` claimed;
`[x]` locally verified and committed; `[!]` blocked. The root parser selects ready
tasks in file order only when all dependencies are `[x]` in the same work branch.
Ready does not mean currently eligible. Human project editors control draft/ready
only, never runner outcomes. These tasks build Impostr, not its users' projects.

This is **single-branch mode**, not sprint mode; the Sprint branch field is retained
for compatibility with the earlier planning baseline. Preserve dirty IMP-009/014,
other existing changes and private logs. No concurrent runner, automatic restart,
new push or merge is authorized by this document edit.

## Archived position notes

**Owner-approved canvas slice (2026-10-26):** Plan and implement the recommended
predefined-card prototype under IMP-028/029 below. Earlier PDF/restore stop and
manual-acceptance instructions stay in force for that delivered work, not as a ban
on focused checks of this new UI. Canvas began on `development` at `547e0e5`, the merge
of GitHub PR #1, and the owner subsequently moved the unchanged uncommitted candidate
to `feature/canvas` based on that merge. Earlier batch branch/PR fields and all attempts
remain history; `development` has no canvas commits.
Interactive implementation only, no runner or Git publication. The owner has now
requested a local canvas commit; the verified implementation and planning records are
delivered together on `feature/canvas`. Earlier checked-but-uncommitted work stayed
`[~]`; IMP-028/029 become `[x]` with this delivery, not a claim of rendered acceptance.

**Canvas outcome:** IMP-028/029 are implemented, checked and delivered together
on `feature/canvas` based on `development` at `547e0e5`. The branch switch preserved
the candidate diff and untracked files; no earlier task/attempt was reset. Focused 61-test pass,
successful pinned build, changed-file lint/format and independent source review;
rendered pointer/trackpad/narrow-screen acceptance is still owner-manual. See task
outcomes at the end. No application stack, runner, live provider or push started.
Delivery commit title: `Add project card canvas with draggable sample trees`.

**Final owner instruction (2026-10-22):** Finish packaging; stop testing, verifying,
looping and comparator refinements. Native backend/composer, extractor retirement
(`d05233f`) and private backup/fresh-target restore (`756a3c8`) are implemented and
committed. The approved implementation queue through IMP-011 is complete with manual
acceptance deferred. Actual synthetic dump/restore transport and app-role ownership
succeeded; automated full constraint equivalence remains unresolved. This is not a
passed restore/browser/provider acceptance claim. No further check/review loop, runner
start, live test or publication is authorized. Preserve prior outcomes and attempts.
The current runbook is docs/local-development.md; old setup history is archived.

**Earlier owner instruction (2026-10-22):** Stop extra automated/browser testing;
owner will manually test the completed application. Composer/fixture repair is
implemented and committed in `34dbcb0` using existing passing web/static/review
evidence and observed startup/owned cleanup. Remaining rendered/full-app acceptance
is deferred, not passed or an immediate queue gate. Next approved work is
IMP-027→IMP-011; do not start another browser fixture to drain this queue.

**Earlier native event repair (2026-10-22):** Keep implementation and execution simple, and
fix the identified PDF event-format defect. Interactive repair has passed the real
synthetic native flow and delivered IMP-025 in `a966d77`; IMP-026 was next eligible then. New focused
repair1/3 used, old native3/3 and runtime-only1/3 unchanged. Ordinary formatting,
fixture packaging and focused checks need no extra owner approval or whole-suite loop.
AGENTS.md is now a short operating guide; old instructions/checkpoints are preserved
in docs/agent-history.md. Product/privacy/data requirements and task IDs stay intact.

**Native PDF scope (2026-10-13):** Native PDFs through OpenCode/Azure, not local text
extraction. Owner requested the necessary backlog/contract updates so this can be
implemented. IMP-025→026→027→011 are approved outcomes; only IMP-025 is initially
dependency-eligible. IMP-017 stays delivered; IMP-018 is superseded without acceptance.
Keep the full dirty candidate and old attempt histories at `58bee09`. No application
change, task commit, runner start or publication is authorized by this planning edit.

**Earlier owner-approved continuous batch (now implementation-complete):** All four outcomes were approved, not disabled.
Dependencies order execution, not approval. On the owner's next root-runner launch,
continue the remaining IMP-027→IMP-011; IMP-025/026 are already delivered. The original
sequence was IMP-025→026→027→011 as each prerequisite became locally verified/committed;
do not stop after the first successful task. The root single-branch helper already
rechecks eligibility between sessions. Preserve practical checks and finite limits;
an actual blocker/exhaustion stops with a checkpoint. After IMP-011 stop without
enabling deferred scope, live-provider tests, push/PR or automatic application start.

The model's documented PDF support and pinned OpenCode file-input implementation are
enough to plan synthetic implementation; the owner's real deployment remains untested
and its live test deferred. Product contract/limits: PROJECT.md, Native PDF contract.
New finite planning allocation (assumption for bounded unattended implementation):
**three substantive attempts per new native outcome**, initially0/3 each. This is new
scope, not a reset of IMP-018/017 or permission to continue their exhausted repairs.
Preserve counts across sessions, no borrowing/automatic renewal. Ordinary formatting,
focused reruns and documentation are not substantive attempts. IMP-011 retains0/5.

Reuse delivered chat/editors/ordinary connection (IMP-005 at978eedd/2bfb5e4). Same-PC
loopback, PDF-only uploads, no private HTTPS/remote/multi-user scope, host auth discovery,
new sandbox technology, installs or pushes/PRs. Future owner-started root helper uses
`RUNNER_USE_SBX=0`; planning does not launch it. Older conflicting next-run directions
below are history. Removed extraction requirements: docs/local-scope-history.md.

**Historical complete-chat preparation (next-run direction superseded above):**
IMP-023 succeeded, but the runner stopped
normally because remaining ready tasks depend on blocked IMP-002. Owner now approved
the complete independent IMP-024 job, including a separate operator-owned relay
connection, rather than further host-config diagnostics. Personal-PC quota item 4 is
cancelled/archived in `docs/local-resource-policy-history.md`; no new quota work.
IMP-024 is the next owner-started root assignment. Older “stop after IMP-023” entries
below are historical. Keep existing completed work, live dependencies and attempt
histories; no automatic launch/push/PR or new scope after this job.

## [x] IMP-024 — Complete local text-chat preparation and one operator handoff

**Owner acceptance decision:** Real-provider compatibility/testing is deferred until
the application is finished; assume compatibility for implementation planning only.
Keep the delivered `setup-accept` command as a later human live test, not an immediate
gate or evidence of success. IMP-024 preparation remains done. Inspection found a
separate ordinary-stack wiring gap: default Compose does not mount/enable the broker,
standalone broker only serves synthetic inference, and operator acceptance owns a
disposable stack. That implementation remains IMP-005 below. IMP-006/008 integration
is delivered synthetically against IMP-024; do not rebuild it. This decision does not
activate ordinary chat, claim live streaming/provider proof or waive release testing.

**Delivered preparation:** Verified local implementation/docs commit `c518baf` on
`feature/impostr-v1`, baseline `23e39ae`. Phase four **3/5 used and delivered**;
phase one **3/5**, phase three **5/5**, and phase two historical **5/5** plus focused
additional **1/3** remain delivered without resets. Independent workflow/operator/
exact-profile reviews PASS. Coordinator build/migration/Ruff and all four integrated
workflow/reconnect/full-restart/reapproval/exact-download gates passed; normal and
injected-failure operator-helper frontdoor verifiers passed with owned cleanup.
Coordinator reran **93 focused unit tests**, all passed. Unchanged web92 and responsive
designer evidence reused. Broader legacy fixture suite's two stale base/migration
assertions are noted, not new acceptance failures.

Fresh exact candidate `252bfcb41a5759e18f761b74d3c1abe4424e95a1df14e493bb0fa6acb4f6dd7e`
passed preflight and normal generated Member rendered specification/backlog imports,
human task readiness/pair/final approvals and all three actual digest-matched downloads.
Agent revision invalidated both approvals/downloads; explicit human reapproval restored
exact downloads. Stop exited0; accounts/login/stack/images/private/broker state removed.

**Stop for HUMAN outcome:** From repository root, in a plain terminal, run only
`/usr/bin/python3 -I -B scripts/imp024_operator.py setup-accept` and share sanitized
result. Agents never execute it. Supported input is explicit public HTTPS:443 Responses
and API-key only; endpoint/route/version/deployment are not guessed. Non-TTY/no-echo
failure stops. Credentials stay trusted-memory-only, not swap/dump protected; bounded
responses are buffered until validation, with no live early-text guarantee. Actual
provider compatibility remains unknown. No ordinary app activation, IMP-002/005/006/008
completion or first-release acceptance follows from this preparation. No push/PR,
permission change, private/operator/live operation or runner launch occurred.

The continuation entries below preserve earlier checkpoints; this verified preparation
supersedes their outstanding phase-four work, not their history or live/release gates.

**Latest phase-three delivery:** Committed `b72e98c`; phase three **5/5 used and
delivered**, phase four **0/5**. Exact approved synthetic handoff correction and base
reconciliation used the fifth attempt; earlier 4/5 stop below is history. Affected
boundary review passed. Coordinator 11 fixture tests and fresh preflight/launch passed
fingerprint `0cd9062476ec6b654acd2931702beeec97766d3dae289beac3d4ea3d179910fe`
on runtime-identical base `1121bb3`. Normal generated Member browser proved questions,
allow-once, agent import, concurrent human-save conflict/text retention and comparison,
composer/tab preservation and last tab after refresh/relogin. Actual DOM observed text
delta while turn still running through Nginx. Designer PASS1440/1024/768/375; existing
web92/static checks reused unchanged. Stop exited0; accounts/login/stack/images/private
state verified removed. No chmod/provider/private operator/live operation occurred.

**Next manual run:** phase four integrated synthetic workflow/recovery/approval/download
proof and ONE reviewed human-only explicit model relay entrypoint. Preserve completed
backend/UI; no resetting used attempts, host config diagnostic loops or more permission
changes. Same scope/live-default-off and exact synthetic handoff exception apply.
Candidate fingerprints need fresh exact input/base reconciliation for changed inputs;
this historical fingerprint is not reusable for arbitrary code. Whole IMP-024 remains
incomplete and IMP-002/005/006/008 live acceptance unchanged. Ready for owner-started
root helper with `RUNNER_USE_SBX=0`; no automatic launch/push/PR.

**Owner-approved development exception / continuation:** Owner accepted the risk of
the too-open development handoff and directed continuing implementation without
permission changes. Allow only existing approved owned UID/GID1000 directory
`/tmp/opencode/impostr-review-handoff`, exact mode0775, for short-lived synthetic
Member login/cleanup handoff. Group disclosure/tampering risk accepted; never expand
to privileged/provider secrets, private fixture state or other paths/modes. Preserve
normal browser sign-in, exact-input profile, ownership/nofollow/file checks and owned
cleanup; do not bypass tool denials. Interactive coordinator delegates smallest fixture
change and affected review, then actual preflight/rendered acceptance or honest
checkpoint. Phase three remains 4/5 before this correction; phase four 0/5. No further
quota/host-config work, chmod, private/live modes, pushes or automatic runner launch.

**Phase-three runner checkpoint:** Candidate preserved uncommitted on
`feature/impostr-v1`, baseline `4a4d820`, delivered backend `a39a2f4` unchanged.
Phase three **4/5 used** (initial UI/profile, actual delta-contract repair,
immutable React state repair, measured account/broker cleanup-order repair);
phase four **0/5**. Independent candidate and affected repair reviews PASS.
Coordinator owned web-check: **92 tests passed**, lint, formatting, typecheck and
build passed. Fresh exact-input preflight fingerprint
`1072055d4913a500f9f1f3826fe3c213db1463a97c6876e70736bcb8fd169a16`
passed migration0007, normal Member conversation/history, cross-Member denial and
verified account/stack/image/broker/worker/channel/private-state cleanup.

**Blocked before rendered acceptance:** Exact-fingerprint `launch` stopped safely:
`The private handoff directory must be owned and mode 0700.` Harmless marker
write/read succeeded, but this does not satisfy the channel safety gate. No generated
login was handed off, no browser/live/operator modes ran, and no permission change
or alternate handoff was attempted. Coordinator web-check containers/network/image
were removed. Owner must restore the approved private handoff's safe ownership/mode
and authorize resumption; retain candidate and remaining phase-three attempt.
Next: fresh exact-input preflight/launch, normal Member rendered/SSE/conflict/relogin
review and owned cleanup before phase-three delivery, then phase four. Whole task
is not accepted; no incomplete application commit, push/PR or automatic runner start.

**Latest verified delivery / runner continuation:** Phase two code/docs are committed
in `a39a2f4`. Owner-approved additional repair **1/3 used**, with historical phase-two
**5/5 preserved**; two extra repair attempts unused, not a budget renewal. Coordinator
executed `/usr/bin/python3 -I -B scripts/imp024_verify.py`: build/migration, focused
API tests, Ruff lint/format and mypy passed; seven actual joined checks and three actual
lifecycle checks passed, including post-restart native question/permission progression,
concurrent human save/import provenance, approval invalidation, uncertain start/reply
crashes without duplicates, active revocation, broker/worker replacement and DB/channel
outage recovery. All owned containers/volumes/networks/images/children/channel/generated
inputs were removed and verified. Independent affected repair/orchestration review
passed; final pure regressions 63 IMP-024 + 21 IMP-023 + 51 IMP-002 passed.

Repair uses the remaining original product-event deadline instead of inherited idle
timeout and tests actual recovered poll/reply ACK rather than stale running state or
queued202. Historical cause is not conclusively isolated. Mechanical harness/static
corrections did not consume substantive attempts; no real provider or private inputs
were used. Older incomplete-backend stop statements below preserve history, not gates.

**Next manual runner:** start phase three on committed backend `a39a2f4`: integrate
chat into existing review/backlog UI, dedicated authorized Nginx stream handling and
fresh exact-input candidate profile/normal synthetic Member rendered review, then
phase-four integrated proof and ONE reviewed human-only model setup/acceptance command.
Phase one remains delivered, phases three/four **0/5 each**; same owner-approved scope,
no additional decision needed for synthetic implementation. Preserve remaining logs/
browser artifacts; no reimplementation, private diagnostics, live operator execution,
installations, push/PR or automatic start. Whole IMP-024 stays incomplete until phases
three/four pass. IMP-002/005/006/008 live gates are unchanged.

**Latest owner repair approval:** Owner chose finish rather than archiving chat and
authorized best-judgment interactive repair/preparation from `0e94e09`. New focused
phase-two budget: **three additional attempts, 0/3 used**, preserving exhausted **5/5**
and all prior checkpoints. Delivered phase one stays delivered; phases three/four
remain **0/5 each**. Tech-lead coordinates senior implementation and affected review;
runner stays stopped until verified backend acceptance and a fresh owner-started handoff.
First determine actual failure after API restart/question reply; inspect lease/recovered
pump progress and product event waiting, not merely retained running state or queued202.
Pass joined flow/save-import concurrency/no-duplicate lifecycle/revocation acceptance;
reuse valid existing evidence, never remove failure assertions or broaden permissions.
Selective verified local commits authorized; no push/PR/private modes or auto-start.

**Depends on:** IMP-023, IMP-004, IMP-013, IMP-014, IMP-021

Owner approved complete durable text chat, planning interactions/proposals and UI,
synthetic-first, plus an explicit private operator relay setup. This independent
implementation outcome does not require blocked IMP-002 live-account acceptance.
Reuse delivered code; do not rebuild human editors or synthetic session proof.

Owner revised the limit to four phased checkpoints, at most **five** substantive
implementation/repair attempts per phase (**20 total**), counted across sessions; no
automatic renewal or borrowing between exhausted phases. Current used counts:
phase one **3/5 delivered**, phase two **5/5 exhausted**, phases three/four **0/5 each**.
Mechanical formatting,
capability inspection and check reruns do not consume attempts. Preserve all prior
IMP-002/023 budgets. One phase's checkpoint is not this item's completion.

**Latest continuation outcome (2026-10-01):** Resumed on `feature/impostr-v1`
at `1bf79bd`, preserving the phase-two candidate from `7f1e7d9`. Attempt four
added joined synthetic HTTP/PostgreSQL/native-channel checks and retained the owned
broker mount-directory inode across clean restarts. Attempt five replaced the
unavailable `httpx` harness dependency with a bounded standard-library cookie/HTTP/
stream client; no installation or lock change. Both affected independent reviews
returned PASS. Developer verified 47 IMP-024 pure tests (21 IMP-023 and 51 IMP-002
also passed at attempt four). Coordinator verified fresh owned builds/migration
`20261001_0007`, 15 focused chat tests and Ruff lint/format of both harness modules.

**Blocked after execution:** The real joined `python -B tests/imp024_joined.py check`
passed normal Member login, project/conversation/native question setup and API-process
restart assertions, then failed `Timed out: native pending permission` after the
question reply. Cause is not established; no further repair is authorized within
phase two's exhausted **5/5** ceiling. Save/import concurrency, joined revocation,
uncertain-dispatch/reply and full broker/worker/DB lifecycle gates were not reached.
Do not substitute component evidence for acceptance or commit incomplete phase-two
application delivery. Candidate and affected docs remain preserved uncommitted.
Owned API/account/project cleanup finished without secondary errors; broker exited,
owned containers/volume/images and both networks were removed, channel directory and
generated env inputs removed. No private/operator/live mode, push/PR or runner launch.
Phase one remains delivered **3/5**, phases three/four remain **0/5**, not activated.
Next requires renewed owner-authorized bounded phase-two diagnosis/completion, not a
private diagnostic or another automatic requeue. Prior outcomes and budgets below
are history; IMP-002/005/006/008 and live acceptance remain unchanged.

**Execution checkpoint (2026-10-01):** Stopped before phase-one implementation at
`eb1f10d` on `feature/impostr-v1`. Coordinator confirmed baseline and preserved
unrelated operational artifacts; architect supplied a read-only boundary plan.
Senior-developer's baseline Git call was permission-denied (combined status,
`git --no-ext-diff --no-textconv log --oneline -8`, and branch inspection).
Its effective rules allow narrower status/log forms but deny general Git; the
tool did not identify the denied component. No retry or alternate tool/agent
bypass, implementation, new boundary scenario or private/live operation occurred.
All four phase counts remain **0/3**. Next requires owner resolution of the
assigned developer's baseline-inspection capability and explicit requeue;
then resume phase one with independent review before new worker/tool scenarios.
Affected application/operator documentation is unchanged because no code changed.

**Restart preparation after reported stop:** Inspection of the preserved summary and
documented developer contract identifies a command-form mismatch: permitted flags
follow `log`/`diff`/`show`; branch inspection is not in that agent's Git allowlist.
Raw rejected arguments/rules were not preserved, so genuine effective capability loss
is not established. Owner's reported stop resumes preparation, not scope or permission
expansion. Ready again for the next owner-started fresh root assignment using the
documented forms and coordinator-verified `feature/impostr-v1`/baseline `2dc810f` facts.
Do not repeat the denied bundle or bypass denial; no agent configuration was changed.
If a necessary compliant operation is denied, record its exact arguments and rules,
then stop. Preserve the prior blocked outcome, all phase counts **0/3**, live restrictions
and file history. This is a corrected executable handoff, not proof of installed
permissions or application delivery.

**Phase-one checkpoint (2026-10-01):** Verified and committed in `ea449c5` on
`feature/impostr-v1` from actual restart baseline `b527a47`. Compliant developer
inspection succeeded; prior denial/history remains above. Phase one used **3/3**
substantive attempts: initial boundary implementation, measured non-Git canonical
permission-pattern repair, and native abort/pending-question cleanup repair.
Independent boundary review and focused affected re-reviews passed before execution.
Coordinator verified 29 IMP-024, 21 IMP-023 and 51 affected IMP-002 tests; actual
`imp024_session.py planning`, `denials`, `cancel`, `error` and five existing prototype
synthetic modes passed with owned cleanup. Proof includes native read/question/reply,
edit permission once with always denied, unapproved canonical proposal capture,
forbidden shell rejection before execution, abort clearing pending state/stale-reply
denial, and incremental text followed by terminal error rather than success.
Affected documentation is updated. No private/operator/live modes or Docker ran.
This item remains **[~]**, not complete: phases two, three and four remain **0/3**
each. Next session resumes phase two on this same branch/committed worker boundary:
private broker Unix channel/UID-auth controls, committed-turn dispatch, durable API
state/restart interruption and revision-safe proposal import, then independent review
before new boundary execution and fresh owned PostgreSQL checks. No extra phase-one
attempts are available; no borrowing or automatic renewal. Product integration,
exact-input rendered proof and reviewed operator entrypoint are still outstanding;
IMP-002/005/006/008 and all live acceptance remain unchanged.

**Phase-two checkpoint (2026-10-01):** Candidate preserved uncommitted from
`7f1e7d9` on `feature/impostr-v1`; phase two used **3/3** substantive attempts
(initial broker/data implementation, inventory/context/CRLF repair, measured native
SSE prompt-echo framing repair). Independent boundary and affected repair reviews
passed before actual channel execution. Coordinator verified 327 focused API/migration/
pair/manifest tests, Ruff, format (36 files), mypy (32 modules), fresh PostgreSQL
upgrade/current `0007` and two preservation/reservation tests, five real UID10001 to
UID1000 native channel cases, and host UID peer denial. Developer verified 41 IMP-024,
21 IMP-023 and 51 affected IMP-002 pure tests. Initial fixture/import-order failures
were mechanically corrected; final large-context/CRLF channel rerun passed.
Owned broker, workers/channel directory, synthetic Compose containers/volume/networks,
task images and generated inputs were removed. Useful docs distinguish proof from
pending acceptance. No private/operator/live modes ran.

**Blocked:** Phase two is not accepted: the joined authenticated API/DB/broker/worker
flow, PostgreSQL human-save versus agent-import concurrency, actual full-process restart/
outage recovery without duplicate dispatch/replies, and joined active-stream/reply
revocation remain unproved. Component tests are not those gates. No substantive
phase-two budget remains; preserve candidate without committing incomplete application
delivery. Next requires owner decision on bounded completion of those focused gates
and any resulting repair, not another private diagnostic. Phase one remains **3/3**
delivered; phases three/four remain **0/3**, not activated. IMP-002/005/006/008 and live
acceptance remain unchanged. Local checkpoint/bookkeeping only; no push/PR/restart.

**Owner-approved five-attempt continuation:** Owner requested five attempts per phase
and preparation for the next manual run. Requeue this same outcome without resetting
history or accepting incomplete phase two. Phase two now has **two attempts remaining**;
phases three/four each have five, while delivered phase one is not reimplemented.
Checkpoint HEAD `dfeafa9`, preserved phase-two candidate based on `7f1e7d9` includes
dirty API/settings/models/document services, chat modules/migration/tests, broker/product
worker/channel probes, synthetic Compose overlay and local docs. Preserve all those
files plus unrelated logs/browser artifacts; stage only verified assigned material.

Next owner-started root assignment: review candidate and reuse unchanged valid review/
component results; finish the four joined checks listed in the phase-two blocker above.
Ordinary in-scope testing and concrete repairs are authorized, including owned synthetic
DB/broker/worker lifecycle checks under existing limits. Selective independent review
covers substantive changes, not a restarted audit on unchanged code. Commit accepted
phase two before moving to UI/candidate work, then continue phases three/four within
the same scope. If a specific available in-budget next step remains, preserve `[~]`
checkpoint for the existing bounded continuation policy; genuine missing capability or
the revised exhausted phase ceiling still stops `[!]`. No borrowing, installations,
private inputs/live modes, push/PR or automatic runner start. One reviewed human-only
model-connection step remains the final operator handoff; no new owner decision is
needed for ordinary synthetic phase-two completion or the already approved UI work.

### Implement in order

1. **Complete worker and inference boundary.** Extend pinned bwrap/session driver into
   fixed bounded operations for sessions, events, questions, replies, abort and planning
   proposals. Reviewed project-constrained tech-lead permits only canonical planning
   file reads/edits and questions; deny shell, delegation, MCP, installation, remote
   fetch, configuration changes and unknown tools. Permission replies cannot enlarge
   policy or grant unrestricted “always” access. Relay validates measured native
   function definitions/calls/results as inference data; it never executes tools or
   accepts arbitrary upstreams/headers/provider-hosted tools. Carry terminal-error
   framing proof into actual relay. Review before new tool/worker scenarios; prove
   real confined questions, permitted edits, denials, cancellation/errors and cleanup.
2. **Private broker, durable API and proposal import.** Implement authenticated narrow
   host-broker Unix channel mounted only into API, not general HTTP/OpenCode proxy.
   Prove real API UID10001/host UID1000 channel access and peer/auth controls; no Docker
   socket/HOME/relay credentials in API/worker. Alembic persistence for conversations,
   last-used tabs, turns/idempotency, ordered events, interactions, durable project turn
   reservations and agent provenance/proposals. PostgreSQL owns authorization and
   document heads; `/workspaces` stays a disposable API mirror, not worker state.
   Dispatch only committed turns, store events before delivery, no long inference DB
   locks. Recover full worker/broker/API restart without duplicate dispatch; unknown
   state is interrupted, not false resume. Agent imports compare captured head IDs,
   preserve concurrent human edits as proposals, invalidate approvals correctly and
   keep newly proposed tasks draft/readiness human-controlled. Focus fresh owned DB
   migration/preservation/concurrency, forged/revoked project/session/reply/stream
   denial, duplicate requests, outages and recovery checks.
3. **Integrate complete chat UI and exact candidate fixture.** Shared chat tabs/composer,
   incremental replies/history, question/permission state, proposal/conflict indicators
   in existing project review and backlog layouts. Preserve unsaved composer/editor/task
   text, focus and last-used tab across updates/navigation/relogin. Extend Nginx only
   for authorized streaming; verify incremental delivery through front door. Build a
   separately reviewed candidate profile pinned to actual committed base and exact
   API/web/migration/Compose/host helper inputs; older fingerprints cannot certify it.
   Fixture's new Unix bind exception is exact and owned, never general host access.
   Generated Member sign-in and authenticated rendered review cover tabs, interactions,
   updates/conflicts and narrow layouts with owned broker/worker/stack cleanup.
4. **Complete integrated synthetic proof and operator handoff.** Same product path
   through deterministic synthetic inference: normal Member conversations, tools,
   reconnect/full restart, manual-save conflicts, pair/final approval invalidation and
   exact downloads. Review substantive boundary/data changes and affected repairs;
   use focused app/static/toolkit checks appropriate to changed seams, not generic
   full reruns. Prepare ONE reviewed human-only setup/acceptance entrypoint establishing
   actual endpoint/route/version/deployment/auth privately, checking the completed
   live flow with synthetic project data and leaving only verified connection available.
   Agents never run it. Command/settings must be implemented/proved, not guessed here.

### Limits and completion

- Live chat is disabled by default and missing broker/relay capability fails closed.
  Synthetic fixture mode is disposable/operator-only, not a public auth bypass or
  fake-live product mode. No synthetic success certifies real account compatibility.
- Explicit operator-owned relay contract does not inspect/modify the rejected host
  configuration tree. Human-only reviewed code can privately use a safe existing
  credential source or no-echo secret input into relay memory (no persistent copies,
  args/env/browser/DB/worker/logs); unsupported auth or endpoint drift stops. No model
  credentials supplied to agents, no blanket file-check removal. Safe setup is not
  a guarantee against host swap/dumps. Independent review/synthetic checks precede live.
- Personal text-chat aggregate quota work is cancelled. Retain practical bounded
  per-turn output/time/request/concurrency policies; adjust measured prototype ceilings
  proportionately for document/history turns, never silently remove bounds or truncate
  required context. Attachment/shared-server requirements remain unchanged.
- Authorized scope: affected scripts/host broker and worker modules, API/settings/models/
  routes/migrations/tests, frontend/components/tests/nginx, Compose packaging, exact
  candidate fixture/tests and useful local docs. No installations/network provisioning,
  private agent inspection, owner's live data/accounts, host fallback, auto-start,
  pushes/PRs/merges or external deployment. Owned local synthetic Docker/DB/browser
  checks use existing coordinator/fixture limits; stop on essential denied capability.
- `[x]` requires whole synthetic product path, durable failure/recovery and authorization/
  proposal invariants, actual rendered exact-input review, owned cleanup, independently
  reviewed operator entrypoint and verified local commits. Stop there for sanitized
  HUMAN operator outcome, not another diagnostic loop. Missing capability/exhausted
  phase means `[!]` with preserved partial work; concrete available in-budget next
  step may continue `[~]` across sessions. Record phase/attempt/checkpoint succinctly.
- IMP-002/005/006/008 stay unchanged: after operator proof they verify their actual live
  acceptance against prepared code, not reimplement it. HTTPS/media/release work remains
  separate. IMP-024 completion alone does not deliver chat activation or first release.

### Preserved earlier position and IMP-023 handoff

- Delivered locally: app/database, login, private projects/drafts, pair approval,
  backlog task API and disposable authenticated browser fixture.
- Approval/download API is locally verified through IMP-020/021 after the preserved
  ten failed attempts. #11 persistence and #12 enforcement passed; #13 was not needed.
  Local commits are not merged release or ordinary-worktree build readiness.
- IMP-014's human-only rail/editor is locally verified and committed, including its
  exact-candidate authenticated rendered review. Live-agent integration remains IMP-008.
- Chat is blocked by IMP-002 isolation/relay proof. Media/private HTTPS work retains
  its documented blockers. IMP-022 now repairs ordinary worktree template builds;
  no chat or release-readiness claim follows from this compatibility repair.

**Continuation after stopped-runner repair:** IMP-020/021 are verified local work;
IMP-014 was subsequently verified on actual base `3b5d603` and delivered in `f67d33e`.
IMP-010's subsequent runner assignment delivered final review/download UI; other
blocked prerequisites remain owner decisions. No earlier fingerprints or API-only
harness templates certify future previews.
Other blockers retain their recorded unmet prerequisites. No automatic restart,
new template integration, network provisioning or attachment limits are implied.

**New runner handoff:** Owner rejected further private-resolver troubleshooting and
authorized preparing independent synthetic session work. IMP-023 below is the only
new executable slice; IMP-002 and its dependent product tasks remain blocked. The
reported `directory_write_mode`/config failure is parked without changing permissions
or requesting another operator command. Prototype capability checks passed at
`e82c809` (51 tests, synthetic/probes, owned cleanup); new server capability is execution
work, not already proved. On the next owner-started root run, `overnight` takes sole
coordination on `feature/impostr-v1`, delegates implementation to senior-developer and
stops after IMP-023 delivery/blocker. No task pushes/PRs, automatic launch, private
resolver reads or live model tests. Use direct root-runner mode, never optional sbx
credential-copy/network/fallback setup. Run from this repository root.

## [x] IMP-023 — Prove confined synthetic session start, stream and resume

**Depends on:** IMP-001

Owner-authorized independent preparation slice after the blocked private model-access
inspection. Reuse committed isolation/relay prototype code (`ae1fab8`, subsequent
streaming changes through `e82c809`) without treating IMP-002 as delivered. New finite
budget: three substantive implementation/repair attempts total, initially 0/3; count
across sessions, preserving all IMP-002 budgets. Capability inspection and mechanical
formatting/check reruns do not consume an attempt. No automatic replenishment.

### Outcome and boundaries

A non-serving operator synthetic harness proves actual pinned OpenCode 1.18.34 server
sessions inside the existing bwrap boundary. Both server and fixed-route Python driver
stay inside the worker; server listens on namespace-private loopback with mDNS disabled
and generated synthetic Basic auth, never host credentials. Reuse clean HOME/config,
discovery masks, runtime pins, mandatory namespaces and owned cleanup. The host relay
stays inference-only and unchanged; generated test agent tools remain denied. No general
server proxy, host listener/browser ingress, shell routes, attachments or prompt-tool
overrides. Synthetic data only; no private config/auth/env inspection or operator modes,
live model, installation, network provisioning, app/API/UI/Compose or runner changes.
Aggregate quotas remain owner-deferred; retain practical time/output/child bounds.

Suggested files: new `scripts/imp023_session.py`, `scripts/test_imp023_session.py`,
and an internal worker/fixture module if needed. Narrow staging/mode seams in
`scripts/imp002_prototype.py`, `imp002_worker.py` and affected tests are allowed;
do not expand relay validation, transport or private diagnostic behavior. Reuse existing
synthetic inference response support where possible. Verified command/docs are recorded
in `docs/local-development.md` after proof, not guessed in advance.

Existing constant-text stub alone is insufficient for these assertions: an internal
namespace-local text-only fixture must make history-sensitive assertions and gate a
delta before completion, plus controlled abort/failure responses. Keep the host relay
unchanged. Use explicit session titles to avoid background title-generation calls;
split bounded scenarios rather than raising the existing four-call relay limit.

### Acceptance and focused verification

- First implement the confined launcher/server/driver seam and pure synthetic tests.
  Obtain independent boundary review before executing any newly introduced server
  scenario. Existing approved prototype commands may be reused for baseline checks.
- Actual startup proves authenticated health/version 1.18.34, unauthenticated denial,
  `/event` `server.connected`, create/read a session, and owned child/socket/state
  cleanup. Discover/confirm actual selected routes via namespace-local `/doc` or pinned
  public source; missing dependency or rejected isolation stops without host fallback.
- Subscribe before prompting; actual OpenCode text delta arrives before deterministic
  inference completion. Distinct sessions remain distinct; explicit second turn sees
  prior conversation and a fresh session does not. Capture only bounded synthetic
  assertions, never raw host settings/transcripts.
- Driver disconnect/reconnect recovers via saved history/status without resubmitting
  the prompt. Restart server within the same worker/private HOME; prove saved history
  and explicit-session continuation. Do not claim SSE replay or full worker-restart
  durability. Abort and one bounded inference failure cannot be reported as successful
  completion; cleanup remains bounded and verifiable.
- Run focused new tests and actual confined scenarios, plus affected existing prototype
  regressions (including file/socket/network/config injection and cleanup). Independent
  review covers substantive isolation/protocol changes; re-review only affected repairs.
  Mock-only or public-source-only results cannot satisfy actual runtime acceptance.

Questions/permission tool execution, proposals, product-session authorization and live
credentials are explicitly excluded and remain IMP-002 acceptance. No chat-dependent
task is unblocked by this outcome. Missing capability/exhausted budget means `[!]`
with preserved partial work; a concrete in-budget next action may follow the existing
bounded `[~]` continuation policy. Local task/bookkeeping commits only, no push/PR.

**Outcome (2026-10-01):** Delivered locally in `1792898` on `feature/impostr-v1`
from baseline `79fc38e`. Independent boundary review passed before new server runs;
one affected repair/re-review corrected the terminal inference-error frame. Budget
2/3 substantive attempts used, 1 unused; all IMP-002 histories remain intact.
Coordinator verified 21 new and 51 existing focused unit tests. Actual confined
`imp023_session.py startup`, `history`, `reconnect`, and `interrupt` all passed:
authenticated version 1.18.34/401 denial/event/session startup; gated text delta before
completion and history separation; history/status reconnect without resubmission;
same-worker server restart/history continuation; abort cancellation and terminal
failure not success. Relay calls 0/3/2/2, no denials, unchanged four-call ceiling.
Existing `imp002_prototype.py synthetic`, `probes`, `synthetic-stream`, `outage`,
and `timeout` regressions passed. File/socket/network/configuration-injection denials
and owned child/listener/fixture/state cleanup passed. Verified exact commands and
limits are in `docs/local-development.md`; PROJECT reflects synthetic-only proof.
No private inputs/operator/live modes, product gateway, SSE replay/full-worker restart
durability or aggregate quota proof. IMP-002 and chat dependents remain blocked.
Local delivery only; stop this batch without push/PR or new scope.

## [x] IMP-001 — Bootstrap app and database baseline

**Depends on:** None

Delivered frontend/API/PostgreSQL/Nginx skeleton, Alembic baseline and pinned local
setup/checks. Verified local commit `af0c9e7`; bootstrap, restart and recovery passed.
Commands and environment limits are in `docs/local-development.md` and `AGENTS.md`.
No shared-server release or Python dependency audit claimed.

## [x] IMP-003 — Admin-provisioned login and private project access

**Depends on:** IMP-001

Delivered offline admin bootstrap/recovery, no-signup login/logout, admin user
management, expiring/revocable sessions, CSRF/rate controls and private-project
authorization. Verified local commit `e4558ae`; API, PostgreSQL, web, toolkit and
browser checks passed. TLS/proxy, agent isolation, restore and audit remain release work.

## [x] IMP-004 — Seed projects and versioned Markdown drafts

**Depends on:** IMP-001, IMP-003, IMP-015

Delivered private project creation, immutable starter provenance and three DB-backed
Markdown drafts with expected-revision/conflict/history behavior. No repo initialization
or runner launch. Local commit `60e9480`, after six implementation attempts and a
rendered-review retry; prior findings/authorizations remain in history.

Independent review APPROVED. Exact candidate `a7675f6d…168737c0`, migration `0004`,
normal synthetic Member browser/designer PASS at 1440/1024/768/375, cross-Member
denial and owned cleanup passed. API 51/9 skipped, PostgreSQL 9, web 35 and toolkit
98/1 skipped plus applicable static/build checks passed. Existing starter provenance
remains immutable; selected-template integration is IMP-022.

## [x] IMP-005 — Project-scoped resumable planning chats

**Depends on:** IMP-024, IMP-004
**Scope:** Authenticated `tech-lead` gateway and project session tabs; proposals
become versioned drafts, never approvals.

**Delivered locally:** `978eedd` on `feature/impostr-v1`, reusing delivered IMP-024
chat/UI/history. Ordinary foreground connection and opt-in Compose overlay remain
default-off; explicit human no-echo provider setup is required. Vetted repository
planning prompt and mode admission deny synthetic activation for ordinary accounts.
Bounded safe early text is verified synthetically; tools/terminal remain validated,
late failure retains partial text without importing proposals. Capacity is 248 turns
per foreground epoch followed by explicit clean human restart, not unlimited service.
Independent boundary/affected repair reviews PASS; coordinator normal-stack verifier
passed build/migration/API/static, joined revision/concurrency/revocation/reconnect,
broker/worker/channel/DB lifecycle and frontdoor workflow with all owned cleanup.
94 focused unit tests passed; affected docs finalized. Repairs 2/3 used (diagnostics,
generated socket-path correction); prior IMP-024 budgets unchanged. Real-provider
testing remains owner-deferred, not passed; no push/PR or runner launch.

**Reconciled remaining implementation:** Tabs, DB histories/events/interactions,
revision-safe proposals and UI already exist in IMP-024 commits `a39a2f4`, `b72e98c`,
`c518baf`; reuse them. Implement reusable ordinary-stack broker/relay setup and owned
lifecycle, not the disposable acceptance fixture. Keep default off unless explicitly
configured; no synthetic fixture activation for real accounts, no credential copies
to API/worker/browser/DB/logs and no host OpenCode server proxy. Determine the vetted
planning-agent source rather than silently importing unrestricted installed permissions.
Use the explicit relay contract already implemented; operator-owned file/host reuse
is a separate unresolved setup choice, not authorized private discovery here. Keep
real-provider testing for the owner after implementation as requested.

Provide a usable normal-stack configuration/lifecycle path verified with synthetic
inputs under existing local limits. Document what owner configuration is still required
before actual use; don't guess credentials/endpoints or call unconfigured chat enabled.
Resolve the requested incremental reply contract: actual real transport currently
buffers until validation. Implement bounded safe early streaming or document a
consequential product decision for owner approval, not a fabricated streaming pass.
DB history reconstruction and visible interruption after worker loss are existing
behavior; transparent native-worker restoration is not a new requirement.

### Acceptance

- Open last-used chat, create tabs, stream/resume after restart/reconnect and answer
  questions under a bounded, default-deny permission policy.
- Session boundaries and serialized file-writing turns preserve human revisions;
  errors/timeouts preserve chat and draft text.

### Verification

Adapter/browser reconnect, forged cross-user session/event/reply denials, concurrent
edits and timeout preservation. Delivered synthetic transport/isolation is IMP-024;
the older IMP-002 live prerequisite is superseded by the owner decision above.

Dependency correction: use IMP-024's delivered synthetic isolation/protocol evidence;
IMP-002's historical live proof is owner-deferred, not an execution prerequisite.
Focused normal-stack setup/shutdown, unavailable broker, reconnect/history, access
revocation and credential-boundary checks apply to changed seams. Existing UI evidence
is reused. A new runtime/fixture boundary needs independent review before execution.
No real model/provider test or runner launch without separate owner operation.

## [x] IMP-006 — Integrate chat with first-stage document review

**Depends on:** IMP-024, IMP-013
**Scope:** Add chat/proposals beside the delivered human pair-review surface.

**Delivered integration:** Existing IMP-024 backend/UI/workflow commits `a39a2f4`,
`b72e98c`, `c518baf` verify revision-safe imports/conflicts, approval invalidation,
questions/permissions, desktop/narrow rendering and owned cleanup. Owner defers
real-provider testing; this closure is synthetic integration, not ordinary-stack
activation. IMP-005 owns that remaining wiring. Acceptance below is preserved.

### Acceptance

- Proposed revisions cannot overwrite newer human edits or silently invalidate/approve
  them. Chat, questions, review and approval work together during conflicts/reconnect.
- Desktop/narrow layouts remain accessible during streaming and approval-pending states.

### Verification

Proposal/human-revision/approval races and authorization; authenticated rendered
chat/review spot-checks at 1440/1024/768/375, keyboard, contrast and reduced motion.
Reuse IMP-013 approval evidence; do not count its delivered UI again.

## [x] IMP-007 — Validate and edit runner-compatible backlog

**Depends on:** IMP-004, IMP-013

Delivered parser-compatible task API and draft/ready edits with unique IDs,
dependency validation, stale-revision handling and preservation of surrounding
Markdown/runner metadata. Root `scripts/backlog.py` remains the compatibility oracle;
no runner outcome management or live-agent integration.

Verified local commit `e2cabfd`. Independent review APPROVED; API 177/11 skipped,
PostgreSQL migration `0005`/11 tests, web 62, toolkit 128/1 skipped and applicable
checks passed. Exact candidate `a2621b7…d4a2e` passed synthetic authenticated
rendering/designer review, authorization denials and owned cleanup. Interrupted work,
boundary/metadata repair findings and candidate authorizations remain in history.

## [x] IMP-008 — Integrate live chat with backlog planning layout

**Depends on:** IMP-024, IMP-006, IMP-014
**Scope:** Add chat and agent-added/updated task indicators beside IMP-014's rail.

**Delivered integration:** IMP-024 commits `b72e98c`/`c518baf` and authenticated
rendered/workflow evidence deliver shared conversation/backlog layout, draft/readiness
controls, agent imports/conflicts and retained edits. Owner defers real-provider
testing; historical title does not imply observed live success. No UI rebuilding;
ordinary connection is IMP-005 and actual release checks remain separate.

### Acceptance

- Agent updates preserve active composer/manual edits; conflicts explain the saved
  version without dropping text. Direct-edit and readiness controls keep working.
- Empty, dependency-waiting, saving, streaming, validation and disconnect states
  remain usable on desktop/narrow screens without overflow.

### Verification

Updates during edits, focus/screen-reader states and authenticated rendered chat/rail
review. Reuse IMP-014's direct-edit/collapse/status checks, not duplicate delivery.

## [x] IMP-020 — Verify inert three-document manifest persistence

**Depends on:** IMP-013
**Scope:** Verify preserved manifest ORM/migration without registering final-approval,
status or download routes. Preserve `20260930_0006` and parent `20260929_0005`.

### Acceptance

- Fresh/populated-0005 upgrade and disposable downgrade/re-upgrade preserve pair
  approvals/history; no final-approval backfill. ORM/schema agree and PostgreSQL
  verifies pair-snapshot composite FK and uniqueness, including invalid inserts.
- Existing auth/drafts/task edits/pair approval still work on the standalone slice;
  final approval/download routes remain unavailable.
- Revision existence is not project/kind authorization; IMP-021 enforces locked
  authorized heads. Persistence alone does not unblock IMP-014 or deliver downloads.

### Verification and boundaries

Independent review against `e2cabfd`, exact standalone-source mapping, fresh owned
PostgreSQL migration/preservation/constraint checks, relevant existing API behavior
and changed-Python static checks. Toolkit tests only for helper/fixture changes;
record actual snapshot commands once proved and verify owned cleanup.

Owned paths: `api/app/models.py`, migration
`api/migrations/versions/20260930_0006_project_approval_manifests.py`,
`api/tests/test_migrations.py`, `api/tests/test_postgres_integration.py`, and proposed
`api/tests/test_project_approval_manifest_schema_postgres.py`. Leave main.py route
activation, approval module and HTTP/concurrency tests for IMP-021. Document schema,
no backfill and disposable downgrade limits after delivery; task commit precedes `[x]`.

**Authorization:** Owner approved “Yes, finish it”: initially direct tech-lead coordination,
senior implementation, separate review, bounded non-serving `/tmp/opencode/` snapshot,
disposable DB checks and selective local commits. Shared #11–13 ceiling: at most one
persistence/test-hardening and two enforcement attempts. New expectations/schema/logic
consume attempts; packaging/formatting/reruns/docs/delivery do not. No unrelated work,
push/PR/merge/deploy, real data, installation, new browser profile or runner restart.

**Runner handoff (owner requested preparation):** `overnight` is the sole execution
coordinator for the next root-runner batch; tech-lead stops interactive implementation
coordination before launch. Delegate implementation to senior-developer and independent
review to reviewer. Local task/bookkeeping commits and bounded owned DB/source setup
remain authorized; no task push/PR, merge, deployment or installation. No concurrent
writer. Root helper assigns one eligible item per session; preserve cumulative attempts
across sessions, at most one persistence/test-hardening attempt and two enforcement
attempts (#11–13 total). Other ready items retain their actual prerequisites/gates.

**Verified preparation, not acceptance:** Coordinator pinned branch `feature/impostr-v1`
at full baseline `e2cabfdc42f6a6a84ea0dcb85cdbd36f0927dccf`. Allowed helper
`/tmp/opencode/impostr-imp020-prereq-20260930/prepare_snapshot.py` (SHA-256
`5602f458a203e6c33f1246a0ba4e7507f0dd8e59c7f5471da9861a8f5844bd02`)
ran `inventory`, then `prepare --summary` and `verify --summary` with full HEAD,
archive SHA-256 and four coordinator-measured overlay SHA-256 pins. Both source
operations returned `exact-source-bytes-match`; no app/DB tests or #11 logic attempt.
Independent in-repo preparation review returned READY FOR EXECUTION, not final acceptance.

- Owned archive: `/tmp/opencode/impostr-imp020-prereq-20260930/baseline.tar`, SHA-256
  `f3960928a0ccc991bdd4205df0a725702a560c5a5e987bc9bf9e549583a59ec8`;
  generated by coordinator's `git archive --format=tar --output=<archive> <full HEAD>`
  with exactly the 57 paths emitted by helper `inventory` (not a full repo archive).
- Read-only `baseline/` and `frozen/` trees under that same directory contain 57 and
  58 files. Frozen inventory SHA-256:
  `6b461659415bc2ec45928de9c9a9ebaf61a2431e153fe109c592554c527b8cb5`.
- `--overlay-sha256` pins for that initial snapshot:
  `api/app/models.py=55830d86896d600807ad0a831ddc190ae82d96d71508e0e918809528f32f8d0c`;
  `api/migrations/versions/20260930_0006_project_approval_manifests.py=88ee12bb30817f57d37c2b54bade9c2ff1bf2ccc41e0cec99ee04199dbb54433`;
  `api/tests/test_migrations.py=e13ca8859d4b0f374db355f3c27dbee1e8ed96e577d165c157d3f6c9727c7ead`;
  `api/tests/test_postgres_integration.py=8428b357a3a8f266b41ca7c92be18157d8fc0c61c2b3c42fdc1d14a1194b352a`.

This is API-only source proof: Compose/DB inputs are not included/pinned. During
execution, pin the necessary committed Compose/DB build inputs separately and prepare
the owned non-serving check setup; do not build the dirty checkout or copy its `.env`.
The proposed new persistence PostgreSQL test is execution work; include it and any
changed task input in refreshed exact-source proof before checks/delivery. The initial
helper is exclusive/no-overwrite and accepts only four overlays; it is not an
unchanging universal profile for future inputs. Preserve earlier artifacts, reconcile
any expanded task-test inventory, and record new actual hashes rather than reuse old ones.

Reviewer reads assigned in-repo code/tests only; the denied temporary marker remains
off limits. Coordinator owns actual baseline/overlay/frozen-byte mapping and sanitized
checks. Do not forward denied contents or bypass the denial. If source mapping or
essential checks cannot be performed through permitted tools, stop with that blocker.

Historical templates may remain **inside the committed-baseline snapshot only**;
do not restore deleted root files or adopt new templates. This allows baseline-scoped
checks without IMP-022, but current-worktree builds/release remain broken.

**Execution blocker (2026-09-30):** Actual branch HEAD is `e2412b1`, whose owner
commit includes formerly partial IMP-009/014 code, including the final-router import
and registration in `api/app/main.py`. Senior reconciliation and independent reviewer
confirm that this violates IMP-020's route-unavailability acceptance; testing only
`e2cabfd` plus persistence overlays cannot establish an inert current branch.
There is no repair within IMP-020's owned paths. Owner authorization is needed for
a narrow forward change deferring those two `main.py` additions to IMP-021 while
preserving all other code. No application changes, DB/app tests or new snapshots
were made; #11–13 remain unused. Existing source artifacts and code are preserved;
IMP-021 remains dependency-blocked. Affected-docs assessment found no delivered
schema behavior to document yet. No push/PR, merge, deployment or runner restart.

**Verified repair/delivery:** Owner requested checking/fixing the stopped runner.
The coordinator delegated the narrow forward route deferral plus persistence checks;
no history rewrite or discarded code. Local commit `d556043` removes only final-router
activation, adds inert HTTP and PostgreSQL schema/preservation regressions, and records
operating limits. The preserved approval module/UI remain for their owning items.
#11 consumed for persistence/test hardening; #12–13 remain for enforcement.
Failing-before HTTP returned 200 instead of 404; repaired candidate passed 110 focused
API tests plus Ruff/format/mypy, fresh PostgreSQL migration, 11 existing integration
tests and 2 schema/preservation/constraint tests with owned cleanup. Independent
in-repo review APPROVED; coordinator reverified exact current-source mapping
`8bd133696732496c567093e11a57bd2dab2de61ade1dde22d69b9873c7de4529` using
`check_current.py verify` (helper SHA-256
`731ff1767dbd95da32f48125eebe03518ca9a6cebe1be580f158fbd3d401e2c9`).
Legacy templates are harness-only, not restored or integrated. Initial schema setup
needed the generated disposable owner role; final owned check passed without widening
app-role grants. Historical runner blocker above is resolved, not erased. No push/restart.

## [x] IMP-021 — Enforce valid approval and immutable three-file downloads

**Depends on:** IMP-020, IMP-007
**Scope:** Finish preserved validation/approval/status/download code as one contract;
fix checkbox normalization, not shared parsers, pair approval, UI or a new architecture.

### Acceptance

- Checked/unchecked canonical metadata cannot supply absent Scope/Acceptance/Verification.
  Boundary/evidence normalization agree without literal-string exceptions. Genuine
  checkbox/multiline/colon/list/table evidence, completed headings, masked examples
  and draft saves still work.
- Invalid current approval returns `422`, stays unapproved, creates no manifest or
  success audit, revision/head change/conflict proposal; all downloads return `409`.
  Required rate-limit writes/admin-access audits remain allowed.
- Invalid existing manifests fail closed on status, idempotent POST and every download.
  Preserve current-pair/exact-backlog preconditions, stale `409`, identical-byte-save
  invalidation, duplicate approval idempotence and one success audit.
- Exact tuple bytes/canonical filenames, account/session/project/CSRF/Origin checks,
  changed-access/foreign/history denials, transaction/commit-failure safety and
  PostgreSQL approval/save concurrency hold. No UI/chat/release completion claim.

### Verification and next step

Actual save → pair approval → invalid final approval → status/persistence/download
denials, positive repeated bytes/hash/filename and relevant regressions. Independent
review covers combined IMP-020/021 material from `e2cabfd`; run focused API/static
checks and fresh owned PostgreSQL `0006`/schema/concurrency checks with cleanup.
Toolkit checks only if helpers/fixtures change; earlier skipped tests are not acceptance.

Owned paths: `api/app/project_approval_manifests.py`, `api/app/main.py`,
`api/tests/test_project_approval_manifests.py`,
`api/tests/test_project_approval_manifests_postgres.py`, and affected local-development
docs after stabilization. Reconcile out-of-scope changes, do not assume extra budget.
Update durable PROJECT.md/AGENTS.md claims only after selective verified local delivery.

**Readiness:** Ready under IMP-020's runner handoff/shared limits, but waits for
committed IMP-020 and its own refreshed exact integrated source proof. At most two enforcement attempts within #11–13;
exhaustion, missing capability or changed scope stops work.
**Consumer rewiring:** IMP-010/011 and IMP-014's execution-only base gate now depend
on IMP-021. Preserve IMP-014's entire candidate-review contract.

**Verified repair/delivery:** Local code/affected-doc commit `2e7a0e9` after committed
IMP-020. #12 fixed shared checkbox framing normalization for metadata boundaries and
substantive evidence; #13 unused. Restored only the two router lines after enforcement
passed and updated the prior inert-route regression to require current valid approval.
Before repair, 12 metadata-only HTTP cases failed while 3 valid controls passed;
after repair, 384 focused API tests plus Ruff/format/mypy passed. Fresh owned PostgreSQL
upgrade `0006`, 12 integration tests including concurrent approval/save, and 2 schema/
preservation/constraint tests passed; containers/volumes/networks cleanup verified.
Independent combined IMP-020/021 in-repo review APPROVED; coordinator exact current
API/Compose/DB byte verification passed with source-map SHA-256
`67194881602d79a1a93c193227e35d5bb4b8267dd3f90605e2b7fe8b63a33b02` via local
`check_imp021_12.py verify` (helper SHA-256
`3bfb80848ec567db63ab849e2ee86877b07959774a8bc1321bb7faf38009d331`).
Historical templates stayed harness-only: ordinary worktree build/template adoption
remain unresolved. No chat, UI/rendered acceptance, release, push or runner restart.

## [x] IMP-010 — Three-file final review experience

**Depends on:** IMP-014, IMP-021
**Scope:** Stage 3 version/status overview: three simultaneous desktop panes and
accessible narrow-screen review/download flow.

### Acceptance

- Compare three approved revisions, distinguish readiness/approval and download
  individually. Changes disable downloads with a clear return-to-review path.
- Narrow navigation preserves position/focus and readable text; no hidden controls
  or horizontal overflow.

### Verification

Authenticated approve → edit-invalidates → reapprove → download browser flow;
rendered desktop/narrow, keyboard, contrast and reduced-motion review. Update user guide.

**Local outcome (2026-10-01):** Verified task/user-guide commit `0c004d3` on
`feature/impostr-v1`, base `daf078c`. Stage 3 has three desktop panes, narrow keyboard
tabs preserving per-file reading position/focus, separate readiness/pair/final status,
and server-authorized individual downloads with saved-edit invalidation/review paths.
Independent UI/profile review and focused supervisor/focus repair review PASS.
Two substantive repairs addressed supervisor stop identity/focus continuity and seeded
task preservation in the synthetic preflight; final test portability fixes were mechanical.
Final exact candidate `15361842…f1742d4` passed fresh migration `0006`, approval/save/
reapproval/download preflight and cross-Member denials. Normal generated Member browser
flow independently verified all three downloads match displayed bytes/canonical names,
saved edit disables all downloads, and explicit reapproval enables them. Designer PASS
at 1440/1024/768/375, with refreshed final-input desktop/narrow keyboard/scroll/focus
and reduced-motion confirmation. Web 77 tests plus lint/format/typecheck/build passed;
coordinator toolkit 144 run, 142 passed, two expected skips (live recovery and host
Python <3.12 API validator); that validator separately passed in pinned Python 3.12.
Both browser runs stopped exit 0 with sanitized owned account/login/resource/image/
private-state cleanup verified. Stage navigation resets file selection/scroll (documented
optional polish); switching files retains position. No push/PR, chat or release claim.

## [x] IMP-011 — Verify same-PC PDF workflow and data restore

**Depends on:** IMP-003, IMP-005, IMP-008, IMP-021, IMP-010, IMP-027

**Implementation delivered; final acceptance owner-deferred (2026-10-22): `756a3c8`.**
Final owner instruction stops additional tests/verification and comparator edits.
The human CLI `scripts/local_data.py` implements private custom-format backup and
transactional app-role restore to a fresh target, with explicit private env, no
overwrite, populated/running-target refusal and no destructive volume reset.
Current instructions are in docs/local-development.md; older text is preserved in
docs/local-development-history.md. No provider auth discovery or host PG install.

Implementation4/5 used; prior budgets unchanged. Actual owned synthetic backup/restore
transport and app-role ownership completed, with all resources cleaned after each run.
The exact constraint comparison failed on PostgreSQL enum-CHECK representation.
Comparator refinements remain, but the final model-derived version was not executed.
Full automated schema/data equivalence, restored-read/denial, populated-target refusal
and rollback acceptance did not complete; do not label them passed. Owner explicitly
chose manual acceptance and stopped further verification. `[x]` records committed
implementation under that revised scope, not completed automated acceptance.
No remaining-attempt drain/check loop is authorized by this completion. Implementation
and guarded restore behavior were independently reviewed; focused pure/syntax checks
passed before the owner stop. No real DB, owner archive or live provider was used.
No automatic app/runner start, installation, push/PR or merge.

### Earlier verification plan (superseded by final manual-acceptance instruction)
**Scope:** Concrete same-PC PDF workflow and restorable data; no private HTTPS,
phone/device, image/DOCX, shared-server qualification or live-provider gate.

Owner authorized five focused verification/repair attempts, initially0/5. Reuse valid
delivered chat/review evidence; inspect full assigned final branch without exhaustive
suite repetition. Owner now defers the full PDF/chat/approval/download browser walkthrough
to manual testing after implementation; do not rerun automated UI acceptance here. Perform
owned synthetic DB backup/restore including original PDF bytes/hashes/metadata, conversations,
document revisions/approvals; actual restored app reads and private access must work.
Backup artifacts stay private disposable fixture data, never Git. Review new restore
helper/credential/data handling before executing; no live DB/dumps or owner's PDFs.
Document verified same-PC startup/shutdown, local-account bootstrap/recovery, PDF
errors/deletion, backup/restore, existing chat epoch/context limits and the later
human live test. Missing optional audits are reported, not claimed passing or made
new scope. Concrete failed workflow/security/data checks block local-use outcome.
Local commits only then stop; no auto-start, operator/live execution, push/PR or deploy.
Finish the documented workflow without extractor services/tools/config; reuse delivered
native-input evidence and check restored original data. Do not rerun historical
parser containment/rejection gates or claim that synthetic receipt proves comprehension.
The later human live test covers the owner's actual deployment reading a PDF; it is
documented, not executed by agents or made an immediate queue gate.

### Preserved earlier wider release acceptance (superseded scope)

### Acceptance

- PC and real phone/other-device walkthrough covers private projects, resumed/new-tab
  chat, actual image/text/PDF/DOCX model inclusion, approvals/conflicts and exact downloads.
- Restart and synthetic DB/media restore preserve history/content. Private HTTPS,
  Origin/CSRF, worker/model limits, upload abuse/authorization denials, dependency/secret
  checks and operator runbook pass. Missing release capability blocks release.

### Verification and readiness

Delivered-revision app/integration/browser/security checks, independent security and
design sign-off, two synthetic accounts/projects for denials, restore and agent failure/
escape drills, and actual remote-device HTTPS smoke. Never expose DB/Docker/worker/relay.
Owner approved draft scope only; route/certificate/proxy commands and restore procedure
are unverified. Fix owning slices rather than replacing their acceptance here.

## [x] IMP-013 — Human-only first-stage document review and pair approval

**Depends on:** IMP-004

Delivered direct PROJECT.md/AGENTS.md review/edit/diff and atomic current-pair approval,
authorization, invalidation and stale-conflict protection. Required decisions use
bounded substantive Markdown evidence, not code/comments/raw HTML. Original stale pair
is preserved and displayed saved heads advance monotonically; unsaved text is retained.

Verified local commit `888e53c` (bookkeeping `31d0f8f`). Independent code/evidence review
APPROVED; exact candidate `9afbbc5e…859b6`, fresh `0005`, PostgreSQL 10, API 81/10
skipped, web 60, toolkit 116/1 skipped plus checks, synthetic Member viewport/two-tab
conflict review and owned cleanup passed. Failed recoveries and settled evidence-rule
decisions remain in history. Human-only intermediate slice, not IMP-006 chat or release.

## [x] IMP-014 — Human-only collapsible backlog planning layout

**Depends on:** IMP-007, IMP-013, IMP-021
**Scope:** Direct task rail, title/body/dependency edits, draft/ready toggles and
conflicts; no chat or agent-update delivery.
**Execution ordering:** IMP-021 is a committed candidate-base prerequisite, not a
product dependency. Never include its unresolved dirty approval code in preview.

### Acceptance

- Rail/document agree at saved revision; conflicts retain edits and cannot synthesize
  execution outcomes. Collapsible desktop/narrow keyboard layouts handle empty,
  saving, invalid and readiness states. IMP-008 retains live-agent integration.
- Reviewed exact-input profile, pinned preflight, normal generated Member sign-in,
  authenticated rendered interaction/designer sign-off, denials and owned cleanup pass.

### Verification and next step

After the verified approval commit, reconcile full dirty diff and build/review a
profile over that actual committed base. Approved inventory: runtime
`web/src/{App,ProjectWorkspace,BacklogPlanning}.tsx`; corresponding `.test.tsx` files;
host fixture `scripts/local_browser_fixture.py` and `scripts/test_local_browser_fixture.py`.
Retain size/path/secret/fingerprint/cleanup guards. Changed inputs require fresh
preflight/rendering at 1440/1024/768/375 and keyboard/focus review; old profiles/HEAD
are not evidence. Unprovable profile blocks, never waives rendering.

Focused web editing/readiness/conflict/navigation checks, helper tests for fixture
changes, API only for affected behavior; selective independent UI/fixture review,
useful docs and verified local commit before `[x]`.
**Checkpoint:** Dirty UI/tests passed 71 web tests plus checks; code re-review found
no remaining defect but was INCOMPLETE without rendering. Owner approved profile
extension and up to three additional substantive attempts; profile not yet built.
Keep ready but waiting. No push/PR, runner restart or chat claim.

**Execution blocker (2026-10-01):** Reconciled actual committed approval base at
`3ab5aee` on `feature/impostr-v1`; no unresolved dirty application changes exist.
Developer inspection and independent reviewer confirm every existing snapshot
requires the deleted root templates, and API packaging still copies them. The
approved UI/fixture inventory cannot supply those missing inputs. Older candidate
bases and API-only harness templates are not authorized IMP-014 browser evidence.
Owner must authorize a narrow browser-harness input exception or IMP-022 integration
before a usable exact-input profile can be built. No application/profile changes,
Docker setup, credentials, preflight or rendering; 0 of 3 additional substantive
attempts used. Coordinator fixture tests: 122 run, 120 passed, 1 skipped, 1 archive
error. Developer web checks could not run without installed vitest/eslint/prettier;
no dependencies installed. Existing docs already state the template/build and
rendered-acceptance limits; no delivered behavior to document. Partial committed UI
and runner changes preserved; local outcome bookkeeping only, no push/PR/restart.

**Blocker resolution:** Owner directed fixing consumers to use the replacement
examples, not restoring old roots or adding a browser-harness exception. IMP-022
verified integration in `9759af6` resolves missing template/archive inputs. IMP-014
is requeued for its original approved profile/rendered work; all 3 additional
substantive attempts remain unused. Reconcile the actual latest committed base,
including new profile/task-section modules and nested template/build inputs, before
preflight. Do not reuse old fingerprints or claim prior partial UI accepted. `overnight`
resumes sole coordination at the next owner-started run; no interactive implementation
will run concurrently. No automatic restart.

**Local outcome (2026-10-01):** Verified task/docs commit `f67d33e` on
`feature/impostr-v1`. Exact profile over committed `3b5d603` includes integrated
IMP-021/022, nested templates and only the repaired BacklogPlanning UI/test overlay
plus fingerprinted host fixture scripts. Independent profile/UI review and focused
repair review PASS. Fresh candidate `14074823…758f13` passed migration `0006`,
template/task checks, Member/admin/session and cross-Member read/write denials.
Normal generated Member sign-in and designer PASS at 1440/1024/768/375 verified
body/title/dependency/readiness edits, Markdown agreement, saving/invalid states,
collapse/navigation/focus and actual stale 409 retention/explicit reapply.
First rendering found a missing-terminal-newline body-save 422; one of three
additional substantive repairs used, fixed and rendered successfully. Web 73 tests
plus lint/format/typecheck/build passed; coordinator toolkit 138 run, 137 passed,
1 gated skip. Empty-backlog rendering remains unit-covered, not live-proved because
the API preserves seeded tasks. Final stop exit 0 and sanitized owned cleanup all
verified. Affected docs updated; no push/PR, runner restart, chat or release claim.

## [x] IMP-022 — Integrate the simplified nested project templates

**Depends on:** IMP-004, IMP-007, IMP-013
**Scope:** Adopt owner-selected `overnight-agent/{PROJECT,AGENTS,BACKLOG}.md.example`
for new projects without changing existing immutable starters/history/approvals.

### Acceptance

- Discovery/narrow Docker packaging loads exactly those inputs; canonical export
  filenames stay unchanged. No unrelated toolkit config/credentials enter images.
- Legacy/new approval profiles enforce substantive decisions, placeholder rejection
  and bounded Markdown evidence. Select by immutable provenance, not user headings
  or installed bundle; unknown/inconsistent profiles fail closed, existing seeds stay intact.
- Simplified scope/acceptance/verification work consistently in task editor/approval,
  preserving IDs/planning markers and root parser semantics. Snapshot inventories
  require coherent reviewed inputs/fresh fingerprints, not old-profile reuse.

### Verification and readiness

Discovery/packaging, exact seeds/digests, frozen legacy/new valid and missing/undecided/
hidden-evidence rejection, edit preservation, authorization/stale revisions and
restart preservation. Independent profile/build-boundary review; focused Python/helper
checks on owned synthetic storage. Draft only: owner deferred execution for approval
work first. Root deletion breaks fresh API builds; path redirection alone is insufficient.
Coordinate with IMP-020/021 without expanding its budget/permissions or restoring roots.

**Execution blocker (2026-09-30):** Runner claim does not override the explicit owner
deferral above and in AGENTS.md. Read-only reconciliation at `4b72ead` confirms discovery,
Docker packaging, approval profiles and snapshot inventories still use legacy inputs;
IMP-022 is not already delivered. Owner must explicitly authorize template integration
despite the unfinished approval work (IMP-020 blocked, IMP-021 waiting). No application
changes, build/DB checks or recovery attempts; existing code and runner logs preserved.
Only backlog/session bookkeeping is delivered locally; no push/PR or runner restart.

**Verified consumer repair:** Owner subsequently directed fixing whatever needs the
replacement examples, authorizing this integration. Local commit `9759af6` implements
exact nested trio discovery/packaging, frozen immutable legacy/simplified provenance
profiles, coherent compact task extraction and fixture archives. Existing seeds/history/
approvals are preserved; unknown/mixed/partial provenance fails closed. No root restore
or weakened approval evidence. Three bounded substantive passes used for section
boundaries, copied-guidance evidence, and applicability/workflow/archive coherence;
IMP-020/021 budgets unaffected. Independent baseline-to-result review APPROVED.
Ordinary runtime/development Docker builds passed; coordinator reran exact source/image
mapping for 38 runtime/62 development files, nested-only inputs and locks/config/parser.
Focused API 442 passed, final affected checks 121 passed plus Ruff/format/mypy; fresh
owned PostgreSQL migration `0006` and 3 concurrency checks passed with cleanup. Toolkit
128 passed/1 gated skip; coordinator fixture recheck 123 run/1 skipped passed. A redundant
186-test run timed out and is not passing command evidence. IMP-014 still needs new exact
candidate proof/authenticated rendering. No push/PR, deployment or runner restart.

## [x] IMP-025 — Send authorized original PDFs through OpenCode and the model relay

**Depends on:** IMP-005, IMP-017

Replace the unfinished derivative-text handoff with native PDF file parts under
PROJECT.md's Native PDF contract. Reuse the preserved IMP-018 candidate, not a new
chat implementation. This outcome delivers backend/API/worker/transport behavior;
composer is IMP-026 and physical extractor removal is IMP-027. Attempts initially0/3.

**Delivered simplicity/event repair (2026-10-22): `a966d77`.**
Owner asked to simplify the documents/process and fix the concrete event mismatch.
New finite allocation3 attempts, 1/3 used; preserve old native3/3, runtime-only1/3 and
all earlier budgets. Accept standard OpenCode PDF event ID/session/timestamp metadata
with relevant bounded identity/time validation; keep original hash/base64, unknown
field rejection, binary stripping, session authorization and existing transport limits.
No new parser, service, compatibility layer or diagnostic framework was introduced.

Independent affected reviews passed. Exact209-source full synthetic verifier passed
at HEADfe75755, fingerprint
`73fde7fdab4e628ea933a5ae84684285edad010dc7d432687f6370b445de10e3`:
real native order/exact decoded bytes/tool follow-up/receipts, retained history,
outage/deletion purge/recovery, authorization/integrity rejections and near-bound input,
plus build/fresh PostgreSQL/migrations/API/Ruff/format/mypy; all owned cleanup passed.
Native tests now use their existing native fixture instead of importing the superseded
API test module. Test-only packaging verification at fingerprint
`7fd236bbd0c7bf352264f0be7260304beb5c59afff8a1776b00ae4ec6fab191b`
passed the existing API-only verifier and cleanup; production code is unchanged from
the successful full flow. The final standalone native inventory omits eight unused
IMP-018 diagnostic/test files without deleting them. Exact201-source full synthetic
verification at fingerprint
`3899574e02df8b2a9496731ee730c52e8d761487885431f45034cd16928c3116`
again passed all native/backend checks and owned cleanup; the delivered native tests
do not depend on the superseded API suite or formatter framework. Coordinator78 native
helper tests, final34 verifier tests and7 reused legacy-negative-fixture tests passed.
Only normal shared fixture registration was staged from conftest; old diagnostic hooks,
legacy PostgreSQL/test/verifier work, planning artifacts and private logs remain preserved.
The native verifier now anchors this verified code commit, preserving ancestry, declared
repair paths, exact source/frozen checks and fresh fingerprints for later profiles.
After the anchor refresh, all80 native helper tests passed; it changes checkpoint
metadata, not product/runtime behavior.
The discovered mismatch is fixed; the historical generic error did not preserve its
exact trigger. No real-provider success, composer, extractor retirement or restore
delivery is inferred. Backend code/migrations/native regressions are locally committed
and `[x]`; owner runner can continue IMP-026→027→011. Do not restart it automatically.

**Historical runner outcome (2026-10-22), before the event repair: blocked; native repairs3/3 exhausted.** Refreshed
209-input preflight and actual synthetic run passed build, fresh PostgreSQL preservation,
legacy fencing/send constraints/capture-delete, migration0012, focused API and Ruff/
format/mypy. The final reviewed repair fixed receiver list-iterator cleanup and added
fixed diagnostics (76 pure tests passed), but the first native PDF turn still failed:
`native_order` / `wait_terminal` / `turn_failed`, durable reason `native_stream_invalid`.
The cause is unestablished; this does not prove a runtime incompatibility. Runtime-only
allocation remains1/3 used, not a general PDF renewal. Exact source fingerprint over
HEADcd13cbf: `28b707dc703a2addb08491bf89e98eb678c6907ba945bfae7ee405be5bf23e53`.
No native receiver-byte/follow-up/history/near-bound/outage/purge acceptance; all owned
cleanup passed twice. Full candidate and repair remain uncommitted. Further general
native repair needs owner-approved finite scope; downstream026/027/011 cannot proceed.
OpenCode version/hash unlock remains valid; no install/private inputs/live/push/PR.

**Earlier owner-requested runtime repair/handoff (2026-10-22): ready to resume, not yet delivered at that checkpoint.**
Owner removed the exact OpenCode version requirement and explicitly requested runner
readiness. Exact executable-hash/version gates are removed without relaxing fixed-path
executable safety, other runtime pins, identity/isolation/config masks, model credential
separation or exact-source capture. Do not repin 1.19.0 or require approval of each future
OpenCode update; incompatible actual protocol/behavior remains a concrete failure.

Independent affected review approved the repair and checkpoint reconciliation. Coordinator
54 IMP-002, 22 IMP-023 and 68 IMP-025 tests passed; actual confined synthetic/probes,
authenticated native startup and planning read/question/once-only edit passed on installed
1.19.0, with all owned state/listeners/children removed. No full native-PDF, Docker/DB,
composer or live-provider acceptance is claimed by this focused preparation.
New runtime-only recovery budget1/3 used; original native2/3 preserved, one native attempt
remains. Unused runtime attempts cannot renew the general native task or older IMP-018.
The original dirty native candidate remains uncommitted. Requeue is authorized here;
future owner-started root batch resumes its real acceptance, then IMP-026→027→011.
Fresh preflight binds actual current HEAD/source bytes with known ancestor/repair-path
constraints rather than demanding the obsolete58bee09 HEAD. Never reuse the historical
fingerprint below for changed inputs. No auto-start/install/private inputs/push/PR.

**Historical outcome (2026-10-14): blocked on pinned runtime capability.** Original-file
capture/inline transport, per-call authorization, exact receipts and forward migrations
0011/0012 are implemented but unaccepted; full dirty IMP-018/025 candidate is preserved.
Independent boundary/harness reviews and affected repairs passed. Coordinator exact-input
209-file build, fresh PostgreSQL preservation/legacy-completion fence/send constraints/
capture-delete race (2 tests), migration0012, focused API, Ruff lint/format and mypy42
passed. Native execution stopped at broker startup: only the public OpenCode executable
hash differs from the required1.18.34 pin; installed version is1.19.0. No receiver/PDF
byte, tool-follow-up/history, near-bound or native outage/purge runtime proof passed.
Repairs **2/3 used**, one remains; old budgets unchanged. All owned cleanup passed.
At that stop the owner needed to provide the approved pinned capability or authorize a bounded reviewed
compatibility decision; no agent installation, pin waiver or automatic requeue.
Verifier candidate fingerprint over58bee09:
`4ad667f43837325cbe40f64693a5bd025adf7d0c45f06e28f6000f0e057c7ad4`.
After authorized recovery, reconcile the actual bookkeeping HEAD/fingerprint rather
than bypassing the verifier's exact-base check. No implementation delivery, push/PR,
live/provider test or downstream-task acceptance; affected docs record this stop.

### Acceptance

- Uploads become available for native attachment without extractor availability or
  derived-text readiness. Before exposing native status/availability, disable legacy
  extraction claims and drain or fence outstanding completions so old rejection or
  retry-exhaustion cleanup cannot remove retained originals. Physical removal is IMP-027.
  Store original identity/size, not base64 in turn/event JSON.
  Keep metadata lists binary-free. Existing stored originals remain usable where they
  meet native limits; failed legacy extraction with no original is honestly unavailable.
  Preserve originals/history with forward schema changes, never rewrite migrations.
- Explicit selection binds ordered IDs/original hashes to durable idempotent turns.
  Only authorized selected originals/history reach OpenCode native file parts and Azure
  Responses inline `input_file`; no remote URLs/provider upload store, arbitrary file
  reads, image types, general proxy or credentials enter the worker. Planning edits,
  native questions/permissions and tool follow-ups keep working with attached files.
- Derive/document finite PDF-bearing framing/body limits for base64 + JSON + existing
  text context; preserve small non-PDF control/text limits. Enforce the per-file and
  combined request allowance, including reconstructed history/follow-ups, before send.
  Over-limit legacy originals remain downloadable/deletable. No silent truncation,
  history dropping, blind resubmission or duplicate replies on reconnect/restart.
- Adapt trusted receipts to exact ordered original hashes and serialized request bytes,
  preserving sent/uncertain/failed-before-send semantics. Wrong/missing/foreign/changed
  files cannot produce a matching sent receipt; a provider rejection is visible and
  not called successful reading. Revalidate deletion/revocation before each submission.
- Preserve deletion fencing, confirmed stop/visible active conflict, outage cleanup
  recovery and purge of DB/broker/native-session/workspace structured content copies.
  Retain non-content idempotency/receipt history, human/assistant quotations and the
  already-observed sent fact; prior provider input cannot be retracted.

### Focused verification

Use the existing exact-input native verifier for actual OpenCode→relay→synthetic
receiver bytes, tool follow-up/history, meaningful access/integrity/limit failures and
deletion/outage recovery. Check changed API/schema/storage behavior and preservation;
reuse unchanged valid build/static/DB evidence. Review substantial trust/data changes
and only the affected repair afterward. Keep owned cleanup and honest receipts; no
parser rebuild, new diagnostic framework, exhaustive matrix or real Azure call.

## [x] IMP-026 — Select and send native PDFs in the planning chat composer

**Depends on:** IMP-025

Add the missing composer on delivered chat/editor UI; no new PDF viewer or local text
preview. Attempts initially0/3. Follow PROJECT.md's native attachment states/disclosures.

### Acceptance

- Upload/list filename and size, explicitly attach/remove selections, authorized download
  and delete. No local processing spinner, extracted text/coverage or parser retry UI.
  Show stored/selected/sending, exact sent/not-sent/uncertain and useful upload/provider
  errors. Removing a selection is distinct from deleting its stored PDF.
- Preserve unsent text and conversation-scoped selections across tabs/reconnect; do not
  duplicate a submitted turn. Handle deletion conflict/cleanup pending, unavailable old
  references and total allowance errors without losing input. Explain original PDF
  transmission to Azure, page-image/context costs and irreversible prior sends.
- Existing questions, permissions, proposal/conflict review, approvals and downloads
  stay usable. Accessible filename-specific keyboard/screen-reader controls and narrow
  layout; no attachment content in approved Markdown downloads.

### Focused verification

Reuse existing focused web/static checks and reviews. Owner explicitly defers remaining
upload/select/send/delete, navigation/reconnect, denial and desktop/narrow browser
walkthroughs to manual acceptance after implementation. Do not launch more automated
browser fixtures or claim those checks passed. Keep server authorization/deletion and
owned-resource cleanup; no owner's PDF/account, live provider or arbitrary dirty preview.

**Delivered with owner-deferred manual acceptance (2026-10-22): `34dbcb0`.** Composer,
types, selection/draft persistence and UI regressions are committed. Existing web87
tests/type/lint/format/build and independent composer/profile reviews passed; unchanged
UI evidence is reused. New fixture recovery allocation2/3 used, old0262/3 and all prior
histories preserved. Cleanup now attempts independent owned steps even if PDF removal
fails; registered empty scaffolding has fd/owner/inode/emptiness fences, not recursive
crash-state adoption. The profile admits verified declared repair/bookkeeping ancestry,
not an obsolete exact HEAD. Focused fixture24 and related17/one gated skip passed.

The exact old synthetic PDF path was tool-denied; owner confirmed it absent by a
metadata-only check. Status proved the registered runtime was owned-empty and inactive;
reviewed recovery removed it and the old private state. Fresh reviewed launch at
fingerprint `7e950b3cfa28307389eec2368e455145728f0116c521d73dd511a614186b5c52`
started the ordinary native connection, normal generated Member login, project creation
and conversation UI. Playwright then denied upload from its external staging path.
No alternate upload/copy was attempted; fixture was stopped and Member/login/Compose/
images/private state/guardian cleanup all verified. Owner then stopped further automated
testing and deferred remaining browser/full-app acceptance to manual testing. It is
not a rendered upload/send or live-provider pass. No broader permissions, workspace
input-generation workaround, installation, runner restart or push/PR. Code delivery
unblocks IMP-027; final app acceptance remains the owner's later test.

**Historical 2026-10-22 outcome — blocked before rendered acceptance:** Composer and exact native
browser-profile candidate preserved uncommitted from `bd6454c`; IMP-025 `a966d77` remains
delivered. Coordinator focused web87 tests/type/lint/format/build passed; fixture11,
related22/1 gated skip and native verifier34 passed. Independent composer/profile review
and affected startup-boundary repair review PASS. Repairs2/3 used (archive/selection
repair, private-parent/bind repair); mechanical formatting/test synchronization excluded.
Fresh read-only profile fingerprint
`2a7aa1240c61c7afbd6bc8871183645cc059361be7762d6575b814929cada9a0`.
Actual launch failed before Member/login/Compose/images were created; sanitized cleanup
retains private recovery state and reports recovery failed. Existing recover cannot
verify private-state/watchdog cleanup and requests operator-assisted diagnosis; Docker
engine failure and actual startup cause are not established. No rendered upload/send,
desktop/narrow keyboard, browser denial or download acceptance; no product commit or
live-provider claim. Preserve retained state and every partial file; next requires
verified owned private/watchdog cleanup before refreshed pinned launch/rendered review.
Final affected-docs pass done; local outcome bookkeeping only, no push/PR or downstream.

## [x] IMP-027 — Retire local PDF extraction and preserve existing project data

**Depends on:** IMP-025, IMP-026

**Delivered (2026-10-22): `d05233f`.** Removed extractor container/overlays,
API parsing/lifecycle/protocol/config/preview and parser-only fixtures/verifiers.
Native originals/sending, authorization, receipts, deletion and agent isolation remain.
Forward migration0013 drops fourteen extraction/provenance/scheduling fields, maps
originals present→stored and absent→failed, and preserves raw bytes/hashes, project/
draft/approval/chat history and legacy-vs-native receipt metadata. Old migrations and
IMP-017 history are unchanged. Public PDF fixture generation is now imp025_fixtures.py,
not a parser dependency. Unrelated dirty/private work remains preserved.
Attempt1/3 used. Independent data/removal and focused-selector review passed.
The exact194-input retirement check at fingerprint
`506ad3566218ee598b4593423c7c2ecb2d680b6038af25d0033dc1db8bebdeaa`
passed both fresh/populated PG preservation cases and owned cleanup. No browser/
full-app/provider rerun or deletion of shared host images/containers/volumes.

Remove obsolete parsing machinery after native backend/composer delivery. Preserve
IMP-017 commits and all prior outcomes; do not reinstall or rebuild a parser for this
task. Attempts initially0/3. Do not delete application attachment/receipt functionality.

### Acceptance

- Remove `pdf-extractor/`, extractor-only Compose overlays, API extractor/lifecycle/
  protocol wiring and configuration, old extraction-preview endpoint, parser-specific
  fixtures/verifiers/tests and obsolete dependency requirements. Retain/adapt useful
  intake, native receipt and authorization regressions; no dangling normal-stack build,
  startup or fixture references to deleted inputs. Keep unrelated chat overlays/tools.
- Forward migration removes or retires derivative/provenance/lease fields and retained
  extracted text consistently, preserving original bytes/hashes, opaque IDs, conversations,
  revisions, approvals and receipt/idempotency data. Define legacy status mapping;
  unavailable originals are not fabricated or backfilled. Reconcile preserved dirty
  migration0010 with the actual committed chain before adding native migration(s).
  Preserve historical derivative-based receipts as historical text submissions; do not
  relabel them as original-file receipts or lose their observed sent/uncertain fact.
- Ordinary local startup and native PDF use need no converter image, socket, dependency
  or background process. Update existing local-development instructions for the actual
  replacement, removing active extractor commands but keeping useful historical links.
  Do not touch unrelated or currently running owner containers/images/volumes. Removing
  shared host artifacts or live DB data is not authorized by deleting repository machinery.

### Focused verification

Inspect removed-input references, ordinary runtime/development packaging and startup
without extractor; reuse native PDF evidence and defer the extra rendered turn to the
owner's manual acceptance. Fresh/populated legacy PostgreSQL upgrade
checks original/download hashes and project/chat/approval preservation with no derivative
use. Independently review consequential data deletion/mapping; owned synthetic resources
only, cleanup verified. Full restored application workflow remains IMP-011, not duplicated
here; no historical parser-suite requirement or host engine migration.

## [x] IMP-017 — Privately upload and extract text-readable PDFs up to 50 MB

**Native replacement decision (2026-10-13):** This delivered outcome stays `[x]` with
its commits/tests/budgets intact. Its extraction/text-only specification and next-run
directions below are historical; IMP-025 reuses private originals, IMP-027 retires the
extractor and derivatives safely. Do not reimplement or reaccept the delivered parser.

**Latest delivery:** Extractor `ca09dc3`, intake `269710f`, lifecycle `8925dfa` complete
this outcome. Phase two2/5 and phase three4/5 used; original extractor and extra-repair
budgets/history preserved. Independent intake/lifecycle/affected orchestration review
passed. Coordinator actual lifecycle verifier passed focused tests/Ruff/format/mypy,
PostgreSQL/migrations and joined ready provenance, retry/busy, terminal rejection blob
removal, deletion during extraction, API crash lease recovery, concurrent ownership,
revocation and graceful shutdown. Pure96 tests passed. All owned cleanup passed.

The latest stop was missing previously cleaned-up image, not a failed sandbox. Owned
reconstruction now verifies unchanged committed extractor inputs and actual packaged
source/build hashes before using immutable ID; no tag-only trust or shared-image
overwrite/removal. Pinned provenance b976249c…4192 preserved. Corrected shutdown fixture
matches pinned Uvicorn SIGTERM exit plus a fresh post-lifespan/PDF-drain marker; no
authorization/deletion assertion removed. Older stopped/candidate prose below is history.

Next: committed IMP-018 PDF-to-chat/composer/inference receipt, phases4/5 each0/5,
then IMP-011 local workflow/restore0/5 in owner-started root batch. No new parser design,
private credentials/live test/HTTPS/publication/automatic start. Entire PDF user workflow
is not delivered until these dependent checks pass.

**Current intake delivery / lifecycle stop (2026-10-02):** Phase two committed in
`269710f`, **2/5 used**. Independent intake/harness/affected reviews PASS;
coordinator intake verifier passed build, migration0008, focused API, fresh PostgreSQL
preservation/constraints/actual-overcap/hash/delete, Ruff/format/mypy, Nginx and owned
cleanup. Phase three candidate is preserved uncommitted, **2/5 used** (initial
lifecycle and provisioned HTTP-client correction), with independent review PASS and
79 coordinator pure IMP-017 tests passing. No lifecycle runtime acceptance yet.

The reviewed lifecycle verifier stopped at `verified_image_available`; actual Docker
inspection confirmed `impostr-pdf:phase1` does not exist. Earlier owned cleanup
deliberately removed it. Cleanup of this attempt passed. This is a disposable fixture
artifact problem, not a demonstrated extraction failure or requirement for an owner
artifact. The explicit no-rebuild direction prevents silently rematerializing it.
Next needs owner clarification authorizing one unchanged pinned-image reconstruction,
exact committed inputs/build-provenance comparison and affected fixture review, then
only new lifecycle checks (not sandbox reimplementation/reacceptance). Preserve
phase-one original5/5, both earlier3/3 and latest1/3; phases four/five remain0/5.
No live/private inputs, pushes, privilege changes or automatic starts. Whole017 and
dependent018/011 remain incomplete; preserve all lifecycle partial files.

**Latest phase-one verified delivery:** Code/docs committed in `ca09dc3`. Coordinator
56 pure tests and full reviewed `/usr/bin/python3 -B scripts/imp017_verify.py
--reviewed-runtime` passed all gates: pinned build, namespace/file/socket denial,
timeout/output/escaped-descendant cleanup, representative PDFs, decimal50MB success,
expansion-limit/encrypted rejection, short-body/overrun/scratch reuse, peer credential
denials, genuine new-listener readiness and whole-job deadline/restart extraction.
Owned cleanup passed. Build provenance b976249c…4192/image68efe37a…dcaf recorded in
local docs. Latest repair **1/3 used**, two unused; original phase-one5/5 and both
previous3/3 histories remain. No provider/private input or privilege changes.

Next owner-started root assignment resumes **phase two DB/intake**, then **phase three
extraction/lifecycle**, each0/5; do not repeat verified sandbox. Entire IMP-017 remains
incomplete until intake and durable lifecycle acceptance passes and is committed.
Then continue IMP-018 phases4/5 each0/5, followed by IMP-011 local workflow/restore0/5
within the already approved batch. Reuse valid evidence; review new data/model/fixture
boundaries before actual execution. No automatic launch, live model/config discovery,
push/PR or reopening cancelled HTTPS/other upload formats. Earlier failure checkpoints
below are preserved history, superseded by this delivery.

**Latest owner direction:** Three focused restart-repair attempts approved from
`2a3d08c`, new0/3; original5/5 and both previous3/3 repair budgets preserved. Owner
requests moving on, not repeated diagnostics. Correct stale-path readiness to prove
new listener before a single recovery extraction; reuse prior PDF/containment checks.
Add only fixed adapter-stage evidence needed to locate a concrete failure, no broad
redesign or new acceptance scope. Verified phase-one delivery enables the remaining
intake/extraction-lifecycle/UI/local-use batch; do not claim acceptance if recovery
still fails. Same review/local commits/cleanup/no-privilege/no-live/no-auto-start limits.

**Latest actual PDF/restart checkpoint:** Renewed repair **3/3 used**, original
phase-one5/5 and prior repair3/3 retained; later phases0/5. Attempt1 introduced strict
fixed client diagnostics; attempt2 replaced the unrealistic expansion fixture with
bounded valid compressed pages and exact limit rejection; attempt3 fixed acceptance
receive shortening the EOF timeout, retaining the absolute job deadline and all
stop/restart assertions. Additional fixed deadline diagnostics were mechanical.

Coordinator52 pure tests passed. Reviewed runtime passed pinned build, isolation/
timeout/output/escaped-descendant cleanup, representative valid/invalid/textless/mixed/
active PDF checks, actual decimal50MB success, expansion limit and encrypted rejection,
short-body/busy/overrun recovery, scratch reuse and peer credential denials. Deadline
EOF and stopped-container assertions now pass. Post-restart extraction still fails
`deadline-recovery/extract/pdf-error/unavailable`; owned cleanup passes. Do not mark
phase one delivered or activate intake/UI from partial success.

Known harness defect: restart readiness only tests socket.exists(); forced supervisor
exit retains its named-volume socket pathname until new startup removes it. That can
race metadata/connect guards, but actual failure cause remains unknown. Next smallest
repair needs renewed finite authorization: fixed adapter stage/cause projection and
new-listener readiness, not failed extraction retries or relaxed bounds. Preserve full
candidate; no raw PDF/traceback/private input, privilege expansion, live model, push
or automatic runner launch. Earlier generic client failure below is historical.

**Renewed representative-client repair:** Owner approved three further focused attempts
from `7c5765f`: new0/3, original phase-one5/5 and prior additional3/3 preserved; later
phases0/5. Keep full candidate and passing containment. First add fixed sanitized
client fixture/stage/error classification, then fix the actual demonstrated failure.
No raw PDF/traceback/private-data reporting, broad sandbox changes or waived assertions.
Interactive coordinator delegates implementation, reviews affected substantive repairs
and owns exact disposable runtime/cleanup checks. Runner remains stopped until actual
phase-one acceptance; no sudo/privileges/host parser/live modes/push/automatic launch.

**Latest recovery checkpoint:** Additional startup repair **3/3 used**, original
phase-one **5/5** and later phases **0/5** preserved. Attempt1 diagnosed exact root
mount propagation EACCES without identifying policy; attempt2 replaced inner bwrap
with reviewed mountless namespaces/Landlock ABI3/child seccomp; mechanical packaging/
native ABI corrections stayed within that attempt. Attempt3 corrected the default
probe stdin (CPython DEVNULL opened read/write) to explicit read-only input.
Independent full/affected boundary reviews passed; pure suite reached41 passing tests.

Coordinator actual `/usr/bin/python3 -B scripts/imp017_verify.py --reviewed-runtime`
passed dedicated pinned build and namespace/denial/timeout/descendant/output cleanup.
Encrypted fixture creation and supervisor/channel readiness were reached. The synthetic
API representative client failed before its captured results could establish which
fixture/request/assertion failed; generic `container-runtime/verifier` is not a root
cause. Owned cleanup passed. Parser/text/channel/representative50MB acceptance and
later channel peer/recovery tests remain unproved. Preserve all candidate code/docs;
no intake/UI activation or failed-candidate delivery commit. No sudo/privileged/policy
disable/host parsing/private inputs were used. Budget exhausted; next narrowly scoped
authorized diagnostic should project fixed client stage/error categories, not raw
tracebacks/PDF data or another blind sandbox adjustment. Runner stays stopped.

**Owner-approved startup recovery:** Owner approved three focused additional attempts
from `ff89d99`, preserving uncommitted extractor/channel candidate and original phase-one
5/5 exhausted history. New repair0/3; later phases0/5. Interactive coordinator delegates
minimal diagnosis/repair of inner bwrap mount-propagation failure, not blind identical
reruns or permission expansion. No sudo/privileged/CAP_SYS_ADMIN/unconfined container,
host parser or private configuration access. Review substantive boundary changes before
actual owned runtime tests; verify parser/channel/resource enforcement and cleanup.
No intake/UI activation from build-only success. Keep blocked until verified startup
acceptance; then prepare owner-started remaining phases without restarting automatically.

**Depends on:** IMP-004, IMP-005
**Scope:** PDF only, max50,000,000 original bytes; private project/conversation upload,
status/list, escaped derived-text preview, attachment download and deletion. No OCR,
image/DOCX/text-file upload, remote fetch or inline PDF rendering. IMP-018 adds sends.

**Execution checkpoint (2026-10-02):** Phase one **5/5 used, exhausted** on
`feature/impostr-v1`, baseline `bc0cd47`; phases two–five remain **0/5**.
Preserved uncommitted extractor/protocol/client/Compose/fixtures/verifier/docs candidate.
Initial implementation, two bounded diagnostic repairs, explicit user-namespace flag
repair and exact NETLINK_ROUTE seccomp refinement consumed the five attempts.
Independent boundary and affected repair reviews PASS; 26 focused pure tests passed.
Dedicated pinned-image builds passed, but actual containment startup still fails:
`bwrap: Failed to make / slave: Permission denied`. The responsible policy/capability
is not established; no parser/channel runtime acceptance or intake/DB implementation.
Every owned runtime/diagnostic attempt removed its containers/channel volume/image;
cleanup passed. No privileges/policy removal, host fallback, private/provider input,
live mode, push/PR or runner launch. Next requires owner-approved bounded recovery
and resolution of the mount-namespace startup failure; no automatic requeue or
borrowing later phase budgets. IMP-018/011 remain dependency-blocked. Historical
zero-attempt readiness blocker below is preserved, not the current scope blocker.

Owner approved implementation and confined-image parser installation; earlier numeric/
design blocker is superseded by concrete current scope. Five ordered PDF phases span
IMP-017/018: (1) pinned extractor/channel boundary, (2) DB/intake, (3) extraction/lifecycle,
(4) model/composer integration, (5) integrated PDF proof. Each phase has five substantive
attempts, initially0/5 (25total); no borrowing/renewal, preserve earlier zero-attempt
blocker and all chat budgets. Capability/format/check reruns aren't substantive attempts.

Use raw application/pdf body and stream-count bytes independently of Content-Length;
scope larger Nginx body limit only to upload route. Opaque IDs, filename onlymetadata,
server ownership/revocation checks on all operations. Store original bytea/derivative
text and bounded metadata/provenance in PostgreSQL with Alembic after0007; no new
durablevolume or disposable/workspace cache as authority. Keep blobs out of routine
metadata lists. Commit upload before conversion, no long DB transaction during parsing;
bounded job lease/retry handles process/API restart. Invalid/rejected blobs removed,
failed state retained; deletion removes original/derivatives, with orphan cleanup.

Dedicated converter image: pinned pdftotext+structural parser (qpdf preferred; alternative
must prove same bounded parsed-object safety), version/source/hash packaging recorded.
Only converter image may fetch/install its dependencies during build. Runtime has no
network/credentials/repo/DB/provider/broker sockets/durable mounts; exact private Unix
channel and bounded jobs/results, non-root/read-only/droppedcaps/no-new-privileges.
One fresh child per conversion, deadline kill/reap and scratchcleanup. Initial engineering
guards512MiB/no swap,1CPU,16PIDs,128MiBtmpfs,30swholejob,500pages,128KiBUTF8 derivative;
prove enforcement and measure representative fixtures, record warranted refinements
without silently disabling bounds. Review before new boundary execution.

Require bounded structural parsing: reject malformed/encrypted PDFs, active actions/
JavaScript/embedded files/XFA/rich media, not regex scanning raw bytes. Text extracted
in page order with page boundaries; reject zero usable letters/numbers as scanned/
image-only unsupported. MixedPDF text layer may be offered with missing-text page
coverage and explicit images/diagrams notread label; no OCR/fidelity claim. Reject
over-output/page bounds, no silent clipping or summarization. Attachment download
Content-Disposition:attachment/nosniff; preview escaped text only.

Focused verification: valid representative near50MB textPDF, overcap actual-body
rejection, spoof/malformed/encrypted/active/zero-text/mixed fixtures, timeout/expansion
failure cleanup, network/secret/sibling denial, unauthorized/revoked/cross-project
access, migration preservation, restart/retry/delete and rawdownload hash match.
Use owned synthetic inputs only. Candidate UI work belongs018; actual parser mocks
cannot satisfy runtime boundary proof. Local committed017 before018.

### Preserved earlier broader attachment acceptance (superseded)

### Acceptance and verification

Opaque IDs/server auth protect upload/status/fetch/delete. Retain originals/derived
text privately until deletion and include media in synthetic restore. Validate bytes/
types and bounded sizes; reject traversal/symlinks/active content/macros/archives and
parser abuse. Restricted networkless resource-bounded extraction only; no remote fetch,
scanned-PDF or DOCX-image understanding. Test cross-project/session denial, spoofing,
exhaustion/failure cleanup, retention/deletion/restore; independently review lifecycle.
Draft scope/retention approved; numeric file/turn/page/pixel/storage caps and processing
boundary must be measured/chosen before readiness. Upload success is not model proof.

**Execution blocker (2026-09-30):** At `a35a676`, developer read-only reconciliation
confirms committed IMP-004, but no attachment intake/lifecycle, measured approved
file/turn/page/pixel/storage caps or restricted networkless resource-bounded extractor.
Runner assignment does not waive this explicit readiness prerequisite. Owner must
approve measurement/design work and the resulting limits and processing boundary
before execution; existing Markdown/cache limits and internal Compose networking
are not attachment evidence. Existing project/local docs already state the planned
boundary; no caps, parser, storage or recovery procedure is invented. No application,
dependency or live-test changes or substantive implementation attempts; preserve all
existing code/logs. Local outcome bookkeeping only, no push/PR or runner restart.

## [x] IMP-028 — Display and navigate independent sample card trees

**Depends on:** None

**Delivery:** Owner-authorized local commit on `feature/canvas`, delivered together
with IMP-029 in `Add project card canvas with draggable sample trees`. Reused the
unchanged passing code/build/test/review evidence below; final staged whitespace and
backlog parsing checked. Actual pointer/trackpad/rendered acceptance remains manual.

**Initial checked checkpoint (2026-10-26):** Implemented, checked, uncommitted—not `[x]`. Added reusable
CardCanvas plus separate seeds/state and tests; pinned @xyflow/react12.12.0 with npm
generated lock under existing Node22.17.0/npm10.9.2. Three independent sample trees,
fixed connectors, header-only drag, selectable text, pan/pinch, 25–150% zoom/Fit,
accessible tabs and selected-card movement controls. No content/connection editing.

Coordinator's focused canvas/state/workspace Vitest run passed **61 tests**. Initial
build caught a test-only partial ReactFlow mock type cast and lint found its effect
dependency warning; smallest test repair made, then affected **3 tests**, production
TypeScript/Vite build, changed-file ESLint and Prettier passed. Source review approved
without important defects. `git diff --check` and backlog parser pass. No browser
suite/live-data check: actual pointer/trackpad/text selection/rendering remain manual.
Production-only npm audit reported0 advisories; npm ci reported5 development advisories
and Vite warned about a578kB minified entry chunk (169kB gzip). No automatic upgrades
or warning suppression; dependency/bundle tuning is a nonblocking future concern.

Implement the PROJECT.md owner-approved card canvas prototype in a reusable frontend
component with pinned React Flow, separate content/hierarchy/layout, custom cards and
several sample boards. Use existing theme and fixed initial positions, no layout engine.

Acceptance:
- Header/title, lorem-ipsum body and arbitrary sample-metadata footer are readable;
  parent/child connector lines follow header-driven card moves without changing hierarchy.
- Canvas pan/zoom and Fit view work; zoom level is visible. Cards retain selectable
  body text and have button/keyboard movement alternatives.
- Accessible board tabs retain independent positions, selection and viewport when
  switching; refresh resets samples. No persistence or content/connection editing.

Verification: Focused Vitest tests for board isolation, movement/hierarchy invariance,
viewport retention and zoom limits; pinned TypeScript/build and changed-file lint/format.
Owner manually checks pointer/trackpad feel and visual rendering; do not claim those passed
from mocked/jsdom tests. No old fixture/browser/provider/restore loops.

## [x] IMP-029 — Integrate the canvas without disturbing planning drafts

**Depends on:** IMP-028

**Delivery:** Owner-authorized local commit together with IMP-028 on `feature/canvas`;
the dependency implementation is in the same commit. Source, tests, lockfile and
planning records are included; no API/data/approval behavior or publication is added.

**Initial checked checkpoint (2026-10-26):** Integrated against the IMP-028 worktree candidate; both
were uncommitted and not runner-eligible completion at that checkpoint. Canvas is a separate
full-width authorized project view; planning/review/chat subtrees are hidden rather
than unmounted. Existing per-user browser memory retains independent board state
by project; refresh resets samples. Focused tests passed for source/chat/in-flight
turn/task-edit preservation, project isolation and no canvas API writes; independent
source review found no material approval/authorization/state-boundary defect. Existing
workspace checks are included in the61-test run above. No API/migration/file/approval
changes, live stack or browser fixture. Owner manually accepts rendered narrow layout.

Expose Canvas in the signed-in project workspace using the IMP-028 component. Give
it useful width/height without replacing existing planning, chat or final review.

Acceptance:
- An authorized selected project can open Canvas and return to planning/review;
  existing unsaved document/task/chat state is not discarded by canvas navigation.
- Samples remain project-local; switching projects does not leak another project's
  layout. No API endpoints, actual directory/file access, migrations or approvals change.
- Narrow-screen controls remain reachable and canvas stays within page bounds.

Verification: Focused workspace navigation/state-preservation tests plus the canvas
checks above; independent source review of integration and state boundaries. Remaining
rendered/full-app walkthrough is owner-manual, not a new automated browser gate.

## Workbench redesign local checkpoint

IMP-030 through IMP-043 were captured in local commit `e2860c0` on `redesign`.
Their specifications, intermediate checks, interruptions and caveats below are retained
intact; statements about uncommitted work describe those earlier checkpoints. The
initial visual direction was superseded by the owner-approved corrective workbench,
not reinstated by archiving it. Provider/restore/server acceptance remains deferred.

## [x] IMP-030 — Introduce coordinated light and dark themes

**Depends on:** None
**Scope:** Replace the single-mode foundation in `web/src/index.css` and add a theme
control available before and after sign-in, without an account-preference API.

### Acceptance

- Shared semantic colors cover surfaces, text, borders, actions, selection and
  feedback in both modes, including native controls and the React Flow canvas.
- Proposed direction: neutral off-white/light surfaces and slate/charcoal dark
  surfaces, with a controlled cool accent. Assess paired visual samples before
  propagating the treatment across the application; exact colors are not fixed here.
- Proposed preference behavior: follow the browser's color preference until the user
  chooses light or dark, then remember that choice in browser storage. Storage failure
  does not prevent use; switching modes does not reset application state.
- Apply the selected mode on initial load without a conspicuous wrong-theme flash.

### Verification

Focused theme/preference tests and browser checks of sign-in and one workspace in
both modes, including reload, readable control states and retained draft text.

### Implementation checkpoint

Theme foundation implemented; pinned build and 33 foundation/App/canvas tests passed.
Designer checked sign-in in both modes at desktop/narrow widths and dark preference
after reload; no important visual defect. Retained editor input is covered by App
tests; rendered workspace assessment follows its layout work. Initial bootstrap-test
URL/type issues were repaired without new dependencies. Verified work is uncommitted,
so the task stays claimed; do not reimplement it or start a runner.

## [x] IMP-031 — Build sharper shared controls and a coherent icon system

**Depends on:** IMP-030
**Scope:** Establish reusable frontend visual primitives instead of separate styling
recipes in every view; no large component-framework migration is required.

### Acceptance

- Consistent buttons, fields, selects, navigation tabs, badges, disclosures and
  feedback distinguish primary, secondary and destructive actions.
- Proposed geometry: small corner radii on controls and panels rather than large
  rounded containers throughout. Typography, spacing, dividers and subtle elevation
  establish clear toolbar, status and content layers.
- One consistent SVG icon family enriches navigation and existing document, history,
  attachment and action controls. Retain useful text labels; icon-only actions have
  accessible names. Any added application dependency follows the existing pinned locks.
- Hover, focus, active, disabled and selected states work in both themes; meaningful
  statuses remain distinguishable without relying on color alone.

### Verification

Check representative controls in a real view in both themes and exercise keyboard
focus, labels and disabled states. Run focused tests for behavior changed by extraction.

### Implementation checkpoint

Shared native control primitives and a local coherent SVG family are implemented,
with no dependency changes. Foundation tests/build and the paired designer check
above passed; ESLint passed and flagged formatting was corrected in the pinned
container. Remaining views adopt these exports in subsequent tasks. Work is verified
but uncommitted, so the task stays claimed.

## [x] IMP-032 — Separate existing destinations into a focused application shell

**Depends on:** IMP-031
**Scope:** Reorganize `App.tsx` and project navigation without introducing new product
actions or requiring a routing-framework replacement.

### Acceptance

- A compact shell provides project context, account access and theme control.
  Projects, the workspace, administrator Accounts and own account security are
  distinct destinations rather than sections of one long scrolling page.
- Existing projects lead the Projects view; creation remains available without a
  permanently dominant form or repeated welcome/identity blocks.
- Project navigation clearly distinguishes Planning, Review/downloads and the
  project-scoped sample canvas. Global account controls do not occupy the work area.
- Selecting a destination reveals the corresponding content at desktop and narrow
  widths. Navigation retains unsaved work, conversation state and in-flight turns;
  existing project-switch guards and role restrictions remain effective.

### Verification

Focused `App`/workspace navigation tests plus browser checks of destination selection,
role-specific navigation and retained input at wide, constrained and narrow widths.

### Implementation checkpoint

Focused shell destinations and a single mounted workspace are implemented. Pinned
build/ESLint and 101 relevant frontend tests passed, including account-role guards,
cross-destination editor/composer/pending-turn retention and session privacy. Designer
checked synthetic Projects, Accounts/security and workspace navigation at 1440/1024/
390px in both themes with no important defect. No live data/deployment was changed;
verified work remains uncommitted and claimed.

## [x] IMP-033 — Give document and backlog editing a usable working surface

**Depends on:** IMP-032
**Scope:** Rebalance `ProjectWorkspace.tsx` and `BacklogPlanning.tsx`; preserve the
existing Markdown editor, task actions and revision/conflict handling.

### Acceptance

- Document/task navigation, editing and Save are primary. Saved/unsaved/revision
  information is compact; history, provenance and comparison remain reachable.
- Pair-approval status and its review action no longer push the main editor below
  a large administrative block. Saving, task readiness and approval stay distinct.
- Backlog list/detail and Markdown modes remain available without a split inside
  an unusably narrow split. Constrained widths show one usable work region rather
  than forcing chat, task navigation and editing into cramped columns.
- Changing work regions preserves drafts, task edits and conflict proposals; moving
  or hiding a pane does not restart chat or submit writes.

### Verification

Focused workspace/backlog tests for navigation, dirty-state retention and conflicts.
Browser-check editing space and access to Save/history at the three representative widths.

### Implementation checkpoint

Editor-first work areas, space-aware region/list-detail layouts and compact expandable
pair review are implemented. The 101-test check above includes 56 workspace and 10
backlog tests; a mock-signature typing issue was repaired and the pinned build passed.
Designer confirmed usable widths, Review selection after Conversation, no page-wide
overflow and retained temporary local input across navigation/theme changes. No writes
were sent by browser checks. Work stays claimed pending authorized local commit.

## [x] IMP-034 — Make conversation and PDF controls one coherent workspace

**Depends on:** IMP-033
**Scope:** Improve `ProjectChat.tsx` and `AttachmentComposer.tsx` presentation without
changing conversation, upload, selection, receipt or provider behavior.

### Acceptance

- Conversation history and composer are adjacent parts of a usable work region;
  Send/Stop and existing conversation selection remain readily accessible.
- Compact PDF inventory and selected-reference treatment use the shared icons and
  controls. Selection ordering and stored-file actions remain available.
- Upload, selection and actual submission status remain distinct. Detailed limits
  and privacy consequences are available before sending without a permanent wall
  of explanatory text between history and composer.
- Existing streaming, interruption, question, permission and failure states receive
  clear treatment in both themes. Navigation/theme changes retain composer text and
  selections without duplicate sends.

### Verification

Focused chat tests and synthetic attachment/question/permission states. Browser-check
composer reachability, selected references and feedback; no live-provider call is needed.

### Implementation checkpoint

Conversation/composer layout, compact PDF inventory and selected-reference controls
are implemented with shared icons/statuses. All 23 chat tests passed, covering ordered
native-PDF sends, receipts/failures, disclosure input retention and stop/question flows;
pinned build and changed-file ESLint passed. Rendered integration follows IMP-036.
No live provider or owner-data writes were used. Work remains uncommitted and claimed.

## [x] IMP-035 — Make approvals and final downloads understandable at a glance

**Depends on:** IMP-033
**Scope:** Improve pair review and `FinalReview.tsx` presentation while retaining
the existing separate approvals, exact revisions, eligibility and download actions.

### Acceptance

- Clearly distinguish document-pair review, final three-file approval and task
  readiness; the current step and next existing action are easy to identify.
- Review prioritizes readable file content with a concise blocker/status summary;
  access to all three files and full validation/provenance details remains available.
- Approval/download controls show adjacent reasons when unavailable. Stale saves,
  unsaved edits and conflicts do not appear approved or downloadable.
- Correct misleading helper copy and ambiguous revision labels only after verifying
  their actual meaning; do not alter identifier or approval contracts to match a label.

### Verification

Focused final-review/workspace tests with valid, blocked and stale synthetic states.
Browser-check file navigation and understandable action eligibility in both themes.

### Implementation checkpoint

Readable keyboard-tabbed file review, compact eligibility/validation presentation and
API-confirmed Document ID/Revision ID labels are implemented. All 10 final-review tests
passed, including UTF-8 downloads and invalid/stale/unauthorized scenarios; build and
ESLint passed. A stale badge hidden by local-edit wording was corrected; its targeted
saved-head/dirty-input/disabled-approval regression passed. Integrated tests/browser
checks follow IMP-036. Work remains uncommitted and claimed.

## [x] IMP-036 — Finish remaining views and verify the integrated visual overhaul

**Depends on:** IMP-034, IMP-035
**Scope:** Complete shared treatment in sign-in, account forms and sample-canvas
cards/toolbars, then resolve concrete integration and usability defects.

### Acceptance

- Remaining views use the coordinated themes, geometry, icons and control hierarchy;
  no conspicuous remnants of the previous treatment remain in the shipped UI.
- Canvas styling and toolbar hierarchy improve without adding real project/task
  content, editing capabilities or durable layouts; existing movement/state survives.
- Representative desktop, constrained-desktop and narrow layouts keep navigation,
  working content, composer and consequential controls reachable in both themes.
- Theme/destination changes preserve drafts and composer input. Keyboard focus,
  dialog return and labelled icon actions are usable in the important flows.

### Verification

Run `npm run build` and affected existing Vitest tests in the pinned web checks
environment; use existing ESLint/Prettier for changed files. Designer spot-checks the
main rendered screens in both themes at approximately 1440, 1024 and 390px widths.
Use synthetic data for write/approval scenarios, not owner project edits or provider
calls. Address concrete important defects; no exhaustive state/device matrix or
reopening of unrelated historical release checks is required.

### Implementation checkpoint

All remaining views and the integrated frontend overhaul are implemented. Pinned
production build, all 142 web tests, ESLint and changed-file Prettier checks passed.
Independent source review approved with no material defect. Bounded final designer
review passed populated conversation/PDF, file review, sign-in and desktop sample
canvas in both themes, with representative 1440/1024/390px checks; canvas text
selection, movement, board switching, zoom and theme-aware arrow markers were checked.
Some width/view combinations were DOM-only, not a full device/gesture matrix.

Browser verification used an isolated frontend preview and synthetic intercepted
APIs; owner-data writes, provider calls and live approval/download actions were not
performed. Existing provider/restore/server acceptance remains deferred. The current
8081 stack was not replaced during verification. All redesign work is verified but
uncommitted on `redesign`; tasks remain claimed pending authorized local commit,
not new assignments or permission to restart the runner.

The owner subsequently authorized refreshing only the existing local frontend. The
`impostr-local` frontdoor was rebuilt and recreated on port 8081; API/database
container identities remained unchanged. Actual sign-in, project opening and both
themes were smoke-checked without project writes or provider calls, and dark preference
survived reload. The browser was signed out afterward. No Git commit or push occurred.

### Owner rejection and corrective checkpoint

The owner rejected the visual result as more amateurish, flat and poorly organized.
Reported defects include the lost green brand, missing M favicon, meaningless
unselected Workspace destination, wrapped Account security label, content-height
sidebar and undifferentiated workspace controls. Renewed live/source review also
found account pages retaining project context and excessive navigation/status layers
before useful content. Previous tests/reviews remain evidence of their checked
behavior, not acceptance of this composition. Preserve working state/data safeguards
and all uncommitted changes; do not reset or reimplement IMP-030 through IMP-036.

The current response is analysis and a fresh draft plan below. No application edits
or further deployment occurred during the reassessment. The designer used the
ui-ux-pro-max review guidance; its local catalogue query was denied, so no catalogue
recommendations were claimed or the denial bypassed. Corrective implementation and
visual-preview approval remain separate next steps.

## [x] IMP-037 — Preview a coherent project workbench

**Depends on:** None
**Scope:** Establish the composition through concrete anonymized previews before
another application-wide reskin. Do not modify the running application in this task.

### Acceptance

- Show realistic Planning previews at desktop width in both themes and a compact
  desktop variant, using current document, backlog, conversation and approval actions.
  Include the original green identity from IMP-038's scope, not placeholder branding.
- One full-height application rail, compact context header and dominant work surface
  distinguish navigation, attached document tabs, toolbar actions and status indicators.
  Documents and Conversation have visible titles and purposeful boundaries.
- Wide layouts provide usable companion conversation space; compact layouts switch
  Documents/Conversation explicitly. The first viewport includes current work/context,
  document selection and useful content rather than a stack of large button rows.
- Proposed material direction: quiet mineral/light document surfaces and layered
  forest-charcoal dark surfaces, restrained depth and green identity. Exact palette,
  proportions and geometry are assessed in the previews, not fixed by this prose.
- The owner assesses the actual composition before broad implementation. A passing
  test suite or no-clipping review is not a substitute for visual acceptance.

### Verification

Inspect paired previews with realistic labels/content and ask whether project, current
work, editable/saved content, status and next action are immediately distinguishable.
Use synthetic content; no owner documents, provider calls or app-data mutations.

### Preview checkpoint

A standalone synthetic workbench concept is served on loopback port 8082, separate
from the unchanged application on 8081. It includes the original green M/favicon,
full-height rail, project-aware navigation, attached document tabs and titled working
surfaces. Designer assessment covered both desktop themes and compact/narrow variants:
content begins around 250px and the previous competing button stack is removed.
Small capitalization, idle action-state and repeated compact-heading refinements were
applied. The owner is now assessing the paired actual previews before broad changes;
this did not establish application behavior. The owner then explicitly selected
"Implement this workbench", approving the paired actual composition for application
implementation. Keep the preview as the visual reference; broad corrective work may
now proceed without resetting the earlier candidate/history. Work is still uncommitted.

## [x] IMP-038 — Restore the green identity and add the M favicon

**Depends on:** IMP-037
**Scope:** Restore the owner-selected brand asset independently of theme/action colors
and supply an explicit browser icon; no application-state or product-flow changes.

### Acceptance

- Reuse the original M glyph and green identity rather than inventing a new mark.
  Preserve the original pale-green M on its dark-green backing in both themes.
- Brand colors are independent of button/action tokens, so changing a theme or accent
  does not recolor the logo again.
- Add an M favicon asset and explicit icon link; the mark remains recognizable at
  browser-tab size and the request no longer falls through to a missing favicon.

### Verification

Compare the restored mark to the original source and inspect it in both themes.
Check the built favicon URL/link, actual browser-tab rendering and reload behavior.

### Implementation checkpoint

Original green M/wordmark and explicit SVG favicon are implemented independently of
theme/action colors. Two brand/asset tests and theme tests passed; the pinned build
passed. An asset-test DOM-realm matcher issue was repaired without weakening glyph,
color or icon-link checks. Actual rendered favicon/theme assessment follows integration.
Work remains uncommitted and claimed.

## [x] IMP-039 — Make shell navigation project-aware and full-height

**Depends on:** IMP-037, IMP-038
**Scope:** Implement the approved workbench shell using existing destinations and the
single session-scoped workspace state owner; no new routes/features are required.

### Acceptance

- Projects is the global entry point. Remove the unconditional Workspace dead end;
  opening a project reveals its named Planning and Review/downloads navigation.
  Returning through that project group resumes existing in-page work, not reselection.
- Account-level pages show account context, not the last project's heading. Identity
  appears deliberately once; routine signed-in/status prose does not dominate work.
- Desktop navigation/background/divider extend to the viewport bottom with coherent
  header offsets and scroll behavior. Accounts/security utilities occupy a clear lower
  area. Account security is left-aligned and fits without awkward wrapping.
- Sample canvas stays a project-scoped demo utility, not a real planning-completion
  stage. Narrow navigation uses a concise labelled disclosure rather than several
  stacked rows of oversized destination buttons.
- Navigation preserves document/task/composer state, in-flight turns, project-switch
  guards and administrator visibility rules. No silent project auto-selection.

### Verification

Check navigation before/after project selection, account context and rail height with
realistic labels at desktop/constrained/narrow widths. Reuse focused role/session and
input-retention tests; check keyboard focus is not obscured by the shell.

### Implementation checkpoint

Full-height rail, project-aware navigation, scoped headers and mobile disclosure are
implemented. The single workspace owns navigation via a narrow command ref; a
prop-to-state effect was removed rather than suppressing lint. All 75 App/workspace
tests, pinned build and changed-file ESLint passed, with role/session, retained input,
review recovery and drawer focus coverage. Explicit Create still opens the created
project; no arbitrary existing project is selected initially. Its asynchronous rail
assertion now waits for the real project context. Visual integration follows; no live
frontend was replaced during this stage. Work remains uncommitted and claimed.

## [x] IMP-040 — Compose Planning as documents and conversation

**Depends on:** IMP-039
**Scope:** Replace the current control stack with the approved Planning workbench,
reusing existing editor, backlog, history, conversation and PDF behavior.

### Acceptance

- Attached Project/Agent rules/Backlog tabs belong to a titled Documents surface.
  Filename/revision, compact Save/Discard/History toolbar and content form one unit,
  visibly different from application/project navigation and status indicators.
- Pair state is concise near the Planning heading; full pair review is a bounded
  secondary region. Save/conflict feedback appears beside relevant work/actions,
  not only after a tall editor. Saving, task readiness and approval stay distinct.
- Conversation is a titled companion pane with useful width on wide desktop; the
  compact Documents/Conversation switch has consistent visible-surface semantics.
  Thread selection, history, composer and selected-PDF summary form one coherent area.
- Backlog's existing task/detail/Markdown choices are subordinate to document tabs,
  with a usable task-list/detail surface rather than another full-strength button row.
- Preserve manual saves, conflicts/reapply, exact revisions, attachment order/receipts,
  streaming/cancellation and input across all surface changes. No rich editor, autosave,
  new task actions or provider/approval changes.

### Verification

Compare rendered Planning against the accepted previews using synthetic realistic
documents/tasks/messages. Focused tests cover tab/surface transitions, dirty/task/
composer retention, conflicts and PDF selections; no live writes/provider are needed.

### Interruption and continuation checkpoint

Planning/conversation/backlog composition is implemented in the worktree and the
updated pinned checks image was built. The subsequent test/build invocations were
interrupted when the owner reported the PC failure; no pass is claimed for them.
The owner requested continuation. Branch, diff and image survived; the existing app,
API and database containers are running, with no old check containers left active.
The cause of the PC failure is not established.

Resume from these files, not a fresh implementation. New finite validation/repair
budget: three focused attempts (0/3 used), retaining all previous checks/history.
Run checks sequentially, with one Vitest worker and bounded temporary Docker resources
to reduce peak load. Do not restart a runner or change Git/deployment permissions.

Continuation attempt 1 passed all 109 affected App/workspace/chat/backlog tests, the
pinned production build and changed-file ESLint. Checks ran sequentially with one
worker and disposable containers capped at one CPU/1536MiB, without a repeat PC
failure. No source repair was needed. Budget used: 1/3; earlier interruption/history
remain intact. Rendered integration and remaining supporting views follow IMP-041.

## [x] IMP-041 — Align review and supporting views with the approved workbench

**Depends on:** IMP-040
**Scope:** Complete the coherent composition across existing Review/downloads,
sign-in, Accounts/security and demo canvas, then check the result as a designed product.

### Acceptance

- Review reuses the workbench frame: saved-file inspection and a clearly titled
  Approval/downloads region. Pair approval, final approval, readiness and immediate
  blockers are distinct; complete validation/provenance remains available.
- Supporting views use the same brand, navigation language, type/surface hierarchy and
  deliberate depth. Canvas remains explicitly sample data with existing movement,
  selection, zoom/fit and independent board/project memory.
- Both themes look intentional. Navigation, real tabs, secondary tools, static status
  and primary actions are distinguishable without relying on identical button boxes.
- Designer and owner judge the rendered result against the agreed composition and
  actual work flow, not only presence of controls or passing functional tests.

### Verification

Use the pinned build and affected existing frontend tests for changed behavior; inspect
main rendered views in both themes at representative wide/compact/narrow widths.
Check the owner's seven reported issues explicitly, plus account context, working-area
prominence and actionable feedback. Retain data/approval safeguards; no exhaustive
matrix, unrelated provider/restore gates, commit or deployment is implied.

### Implementation checkpoint

Review now uses attached saved-file tabs and a titled Approval/downloads surface;
supporting account/sign-in and live sample-canvas views share the workbench treatment.
Planning/chat remain mounted across navigation, with the shared page-heading/focus
target retained. All 148 frontend tests, pinned production build, ESLint and changed-
file Prettier passed after the PC interruption, sequentially with one test worker and
bounded disposable containers. This verifies changed behavior, not final visual
acceptance. Independent source review and rendered comparison to the owner-approved
paired preview are next. Source stays uncommitted; the running frontend is unchanged
from before the corrective implementation.

### Second interruption and frontend-delivery blocker

Before the second reported PC restart, independent source review approved the current
candidate and bounded rendered comparison found the real workbench faithful to the
owner-approved paired previews. The favicon was linked and returned HTTP 200; no
provider, approval, save/send or account-write acceptance was claimed. Narrow reload/
return-banner compaction was noted as optional, not new scope.

The owner requested continuation again. Source, the checked image and compiled
preview assets survived; a lightweight capped source comparison matched the current
web inputs to the checked image. The stopped preview's assets were preserved as Docker
image `impostr-workbench-built`, including the verified JS/CSS bundle and favicon.
No compiler, tests or browser were restarted. Cause of the PC failures remains unknown.

New finite delivery/repair budget: three focused attempts; attempt 1 preserved and
validated the existing assets. Creating `/tmp/opencode/workbench-runtime.Dockerfile`
was denied by the planner's Markdown-only edit permission. No alternative write or
permission bypass was attempted. Frontend refresh is blocked on a permitted packaging
writer or the narrow missing capability; port 8081 still serves the earlier frontend.
API/database containers and all uncommitted work are preserved. No Git commit/push or
runner restart is authorized by this continuation.

Delivery attempt 2 resolved packaging through the application's existing permitted
implementation writer, which created only the exact temporary runtime recipe. The
planner's Markdown-only permission was not changed. The runtime image copied the
preserved compiled assets; no Node compilation, test suite or browser was restarted.
Only the existing `impostr-local` frontdoor was recreated on port 8081; API/database
container identities stayed unchanged. Static HTTP checks returned the expected
checked JS/CSS bundle and original green M favicon with correct content types.
The frontend-refresh blocker is resolved. Delivery budget used: 2/3; all interruption,
permission and validation history above remains. Source is still uncommitted and the
task stays claimed pending authorized local commit, not a fresh runner assignment.

## [x] IMP-042 — Center the sign-in group vertically

**Depends on:** None
**Scope:** Correct only the public sign-in frame's CSS, preserving the existing
branding, theme, authentication behavior and authenticated workbench.

### Acceptance

- Center the logo/theme row and login form as one group horizontally and vertically
  when they fit the viewport.
- Short viewports and expanded validation/error content scroll naturally with safe
  top/bottom space; fields and the access footer are not clipped or overlapped.
- Do not change the authenticated shell or add another login flow.

### Verification

Check the scoped layout rules and generate only the changed stylesheet in the pinned,
bounded container. Preserve the previously checked application JavaScript and reuse
its evidence; no full suite, TypeScript rebuild or new browser session is required.
Verify the local frontend serves the updated stylesheet after frontend-only refresh.

### Implementation checkpoint

Only the public-frame CSS changed: the header/form group now centers within the
viewport, with non-shrinking content, natural short-screen overflow and a separately
anchored access footer inside reserved space. Source/geometry review and Prettier passed.
A bounded CSS-entry Vite build retained vendor/workbench/utility selectors, generated
`index-BR5w7S6S.css`, and changed only the stylesheet href in the preserved built HTML.
The checked application JS `index-DDSo7KlT.js` was reused unchanged; no TypeScript,
full test suite or new browser session was run.

Only the local frontdoor was refreshed on 8081. After a transient startup connection
reset, HTTP checks confirmed the new CSS and preserved JS reference, and API health
returned OK. API/database container identities stayed unchanged. Browser pixel-level
reinspection was deliberately not restarted after the earlier PC failures. Source
remains uncommitted and the task stays claimed pending authorized local commit.

## [x] IMP-043 — Give password fields a full-width input

**Depends on:** None
**Scope:** Correct the shared password-field CSS without changing authentication,
visibility-toggle behavior, field labels or the centered sign-in frame.

### Acceptance

- Password inputs use the same full available width as adjacent text inputs.
- Place the existing Show/Hide control inside the input boundary with enough reserved
  text space; showing a password does not change field geometry.
- Keep the toggle keyboard-accessible and non-submitting in sign-in and existing
  account password forms, in both themes.

### Verification

Inspect the scoped CSS against the shared component and regenerate only the stylesheet
in the pinned bounded container. Reuse unchanged JavaScript and existing behavior
evidence; no full build/test suite or new browser session. Verify the refreshed frontend
serves the new CSS while preserving the application script.

### Implementation checkpoint

Only shared password-field CSS changed: the input now fills its field width, with
reserved text padding and the existing fixed-width Show/Hide control positioned inside
the input. The semantic wrapper selector stays matched when the password becomes text;
DOM, button type, ARIA, keyboard behavior and authentication JavaScript are unchanged.
The previous public-frame centering remains intact.

Source/cascade review and Prettier passed. Bounded stylesheet-only generation retained
vendor/workbench/utility selectors and emitted `index-ym64-53m.css`; the checked JS
`index-DDSo7KlT.js` was reused. Only the local frontend was refreshed; HTTP confirmed
the new stylesheet and API health, with API/database container identities unchanged.
No full suite, application-JS compilation or new browser session was run. Work stays
uncommitted and claimed pending authorized local commit.

## Sign-in reference styling local checkpoint

IMP-044 and IMP-045 were captured in local commit `5b86e41` on `redesign`.
Their earlier uncommitted checkpoints are retained below; the horizontal alignment
requested in IMP-045 supersedes the initial light-mode stacked branding in IMP-044.

## [x] IMP-044 — Match the supplied light/dark sign-in references

**Depends on:** None
**Scope:** Restyle only the public sign-in screen using the owner's two reference
images, after the existing implementation checkpoint was locally committed.

### Acceptance

- Light mode has the soft off-white dotted backdrop/mint glow, prominent centered
  M/wordmark and white elevated card with a restrained green top accent.
- Dark mode has a green-black base, faint horizontal lines/soft glow, compact brand
  and theme row, dark card and mint primary action with dark text.
- Use the references' Welcome back hierarchy, readable labels, administrator-access
  notice and private-workspace footer. Do not reproduce annotation text or fake
  browser-window chrome.
- Preserve theme switching, centered responsive layout, equal-width password input
  with its internal visibility control, native validation, CSRF/login/logout behavior
  and existing account/workbench views. Reuse the original M glyph and favicon.
- Background treatments are static/local CSS, with no new assets, packages, features
  or expensive animated/filter effects.

### Verification

Check affected sign-in tests and changed-file lint/format in the pinned environment,
sequentially with one worker and capped containers. Generate frontend assets without
the full TypeScript/test suite; keep prior unchanged behavior evidence. Do not launch
a new browser session after the earlier PC failures. Verify the frontend-only update
serves the newly generated assets; API/database/provider setup remains unchanged.

### Implementation checkpoint

The requested prior-work checkpoint was committed first as `e2860c0`; its completed
task records were then archived intact in `7bc4687`. Reference-based changes followed
those commits and remain uncommitted.

Only public sign-in markup/copy, auth-scoped CSS and affected App tests changed. Light
mode has the dotted stone backdrop, static mint halo, stacked branding and accented
white card; dark mode has faint horizontal rules, a dark panel and mint action. The
footer flows below the card, and Welcome back replaces the previous heading. Shared
authentication handlers, password toggle/width behavior and workbench views are
unchanged; favicon/original M glyph are retained. No fake browser chrome or new assets.

Four focused login/CSRF/error/logout tests passed, including retained fields and
non-submitting visibility-toggle assertions. Changed-file ESLint/Prettier and bounded
Vite asset generation passed, sequentially at one CPU/1536MiB. No full suite,
TypeScript rebuild or browser session was launched; no pixel-perfect rendered match
is claimed. The local frontdoor serves `index-VDc4AG2a.css`/`index-BbP0ANGd.js` with
HTTP 200 and API health OK. API/database container identities stayed unchanged; no
provider connection was started/reconfigured. Source remains claimed pending a future
authorized commit of these new changes; nothing was pushed.

## [x] IMP-045 — Keep sign-in branding in place across themes

**Depends on:** None
**Scope:** Use the current dark-mode horizontal brand/theme row in both modes,
without changing the reference-based colors, backgrounds or login behavior.

### Acceptance

- Light and dark share logo position/size, wordmark typography, row alignment,
  theme-control placement and spacing, so switching modes does not move the card.
- Retain centered responsive grouping, full-width password field and the distinct
  light/dark visual treatments; authenticated views remain unchanged.

### Verification

Inspect shared versus theme-only rules and regenerate the stylesheet with the pinned,
bounded CSS-only path. Reuse existing JavaScript and behavior evidence; no full build,
test suite or browser restart. Verify the frontend serves the updated stylesheet.

### Implementation checkpoint

Both themes now share the horizontal flex row, 32px mark, 24px wordmark, static theme
control and identical spacing. Theme-only header rules retain contrast colors, not
geometry. Source/cascade review and Prettier passed; bounded CSS-only generation
emitted `index-KgXiZ5zy.css` and preserved the current `index-BbP0ANGd.js` script.
Only the local frontend was refreshed; stylesheet HTTP and API health checks passed,
with API/database container identities unchanged. No new browser/full suite or
application-JS rebuild was run. New styling remains uncommitted; the earlier checkpoint
commits are unchanged, and this task stays claimed pending authorized local commit.

## Backlog canvas local checkpoint

IMP-046 through IMP-052 were locally committed in `d9663be` on `backlog-canvas`.
The uncommitted outcomes below describe earlier checked checkpoints; their task
specifications, dependencies, checks and repair history are preserved intact.

## [x] IMP-046 — Give Backlog its own page and shared editing state

**Depends on:** None

Extract the existing backlog snapshot/draft/conflict state so Backlog and Canvas can
use one editor without losing the current document/chat protections.

Acceptance:
- Backlog is a project destination, with list/editor and Markdown views. Planning
  keeps Project/Agent rules and conversation; review/recovery links reach the right
  page. Existing approval availability remains unchanged.
- Desktop has one detail editor, not redundant Tasks/Detail buttons; compact views
  have clear return navigation. Dependencies use title/ID search and removable chips.
- Navigation retains task/Markdown drafts, selection and in-flight saves/turns;
  background backlog updates reconcile even when another document is selected.

Verification: Extend existing BacklogPlanning, ProjectWorkspace and App tests for
page navigation, shared drafts and dependency selection. Check changed frontend
build/lint and inspect desktop/compact editor layout; reuse existing chat evidence.

Outcome: Implemented and checked, uncommitted. One mounted project-keyed backlog
writer serves both destinations. Focused navigation/draft tests and rendered
Canvas → Backlog → Markdown retained-input/save checks passed.

## [x] IMP-047 — Save dependency edits and Draft cascades together

**Depends on:** None

Extend the existing server task/document flow with the planned human preview and
atomic save behavior; keep the runner and document-approval contracts unchanged.

Acceptance:
- Marker/dependency edits compute the PROJECT.md Draft-only cascade, stopping at
  completed tasks. Preview names affected tasks; cancel writes nothing; confirmation
  commits the edit and demotions in one backlog revision.
- Task and raw-Markdown human writes share this behavior. Ready remains an explicit
  selected-task change, with no blanket normalization on unrelated edits.
- Stale confirmation retains attempted input and requires a fresh review. Preserve
  protected blocks, permanent IDs, unrelated Markdown and Branch/PR metadata;
  agent proposals cannot indirectly change readiness.

Verification: Focused backlog parser/task/document tests for a branching demotion,
connection-triggered demotion, protected/completed boundaries and stale confirmation.
Reuse PostgreSQL save-race fixtures for the changed atomic write path. Review this
data-sensitive change; no provider or runner execution is needed.

Outcome: Implemented and checked, uncommitted. Task/raw saves use revision-bound
409 previews and optional `confirmed_content_sha256`. The focused 156-test API run
and both PostgreSQL save-race cases passed; source review approved the changed paths.

## [x] IMP-048 — Display the current backlog as a usable task graph

**Depends on:** IMP-046

Replace the normal sample-canvas view with a live Backlog board driven by the shared
saved task snapshot, reusing React Flow and existing canvas controls.

Acceptance:
- Every saved task has a compact card; prerequisite → dependent arrows show multiple
  prerequisites and disconnected tasks correctly. Selection opens the shared editor.
- Title/ID search reveals tasks; pan/zoom/Fit and non-drag movement remain available.
  Initial dependency-column placement is deterministic; later updates preserve manual
  positions rather than automatically rearranging the board.
- Loading, empty and malformed-backlog states are distinct. Invalid Markdown links
  to its editor for repair; the canvas never invents or silently normalizes task data.

Verification: Focused canvas/state/shared-workspace tests for graph projection,
selection and snapshot refresh. Inspect a branching synthetic backlog with several
dozen tasks for readable cards, finding off-screen tasks and useful editor space.

Outcome: Implemented and checked, uncommitted. A real 20-task branching synthetic
backlog rendered with compact cards and title/ID reveal. Desktop/compact and
light/dark spot-checks passed; graph/state tests passed.

## [x] IMP-049 — Create and edit real backlog tasks from the canvas

**Depends on:** IMP-047, IMP-048

Make Canvas the quick task-authoring surface, not just a visualization.

Acceptance:
- New task opens a title-focused form with a suggested adjustable valid ID; successful
  creation produces a real Draft card with a dependency declaration and selects it.
  Full body/acceptance/verification can be filled through the shared editor afterward.
- Add dependent creates a Draft connected to the selected prerequisite. Standalone
  tasks need no connections; no separate idea-card lifecycle is introduced.
- Failed creation retains input without pretending the card is saved. Edits save
  through the shared state and immediately agree with Backlog list and Markdown.

Verification: Focused creation/edit tests using existing task API fixtures, including
an ID collision and retained-input failure. Walk through creating a small chain and
an isolated task, then editing the same tasks from Backlog.

Outcome: Implemented and checked, uncommitted. Rendered isolated-task and Add dependent
creation, suggested IDs, shared editing and saved Markdown agreement passed. Focused
creation tests passed, including retained input on an ID collision.

## [x] IMP-050 — Edit dependencies and readiness directly on the canvas

**Depends on:** IMP-047, IMP-048

Enable deliberate dependency connections and Draft/Ready actions with clear feedback.

Acceptance:
- Connect/reconnect ports or use the shared searchable prerequisite picker; both
  represent the same dependency. Selected-edge removal disconnects without deleting
  tasks. Explain direction as “B depends on A,” not ambiguous parent/child labels.
- Draft/Ready controls use the planned preview/save flow. Pending or rejected changes
  are visually distinct from saved edges/markers; a cancelled preview restores the
  saved graph. Protected semantic edits remain unavailable.
- Cycle failures and newer saved revisions preserve the attempted edit with a clear
  correction/review path. Card selection, dragging and form controls do not compete.

Verification: Focused canvas/shared-editor tests for connect/remove, non-drag parity,
preview/cancel/save and a rejected cycle. Inspect actual connection dragging and a
Draft cascade on a synthetic branching graph; do not infer pointer usability from mocks.

Outcome: Implemented and checked, uncommitted. Actual port dragging, connection
removal and confirmed downstream Draft demotion passed in the disposable app;
focused preview/cancel/save and rejected-cycle tests passed. Reconnection changes
the prerequisite end; changing the dependent uses remove/connect.

## [x] IMP-051 — Restore project canvas layouts after refresh

**Depends on:** IMP-049, IMP-050

Add separate project/board layout persistence and connect it to completed canvas
movements, keeping document revisions and approvals out of coordinate saves.

Acceptance:
- A forward migration and authorized bounded layout API store positions/viewport
  with an independent layout version. Reload restores each project's board layout;
  task content and connections still come from the saved backlog or fixed examples.
- Drag completion and keyboard movement save without request-per-frame writes;
  another tab's layout is not silently overwritten on a version conflict.
- Movement leaves backlog heads/approval unchanged. If layout saving fails after
  creating a task, that task remains saved; show a separate retryable layout message.

Verification: Focused API access/version and migration-preservation checks, plus
canvas reload/failure tests. Walk through create → connect → move → refresh across
two synthetic projects, and confirm list/Markdown agreement and stable positions.

Outcome: Implemented and checked, uncommitted. Migration0014 applied to disposable
PostgreSQL; separate bounded project/board CAS storage and API tests passed. Rendered
card movement persisted position/viewport across refresh without changing backlog
revision. Review found new-card placement and pre-hydration overwrite defects; both
were repaired with focused regressions, and re-review approved the fixes.

## [x] IMP-052 — Show clearly labeled example diagram tabs

**Depends on:** IMP-048

Give Canvas secondary Data Flow / ETL and Activity / Flowchart tabs without building
their future editors or integrations.

Acceptance:
- Fixed examples resemble an ingestion/transformation/storage pipeline and a branched
  activity flow. They are clearly read-only examples, not actual project systems.
- Tabs retain independent views and reuse existing pan/zoom/layout controls. Task
  creation, readiness and dependency-edit controls belong only to the Backlog board.

Verification: Focused board/tab isolation tests and a visual spot-check of examples,
labels and controls. No live metrics, diagram authoring or provider checks.

Outcome: Implemented and checked, uncommitted. Both realistic read-only example tabs
passed state-isolation tests and rendered desktop/compact/theme spot-checks.
