# Working across agents and profiles

Lessons from running several agents, accounts and computer profiles together. Each rule exists because skipping it cost time or work. Rules for one repository stay in `AGENTS.md`; this file is about how agents work with each other and with the maintainer.

## Names

- Say what a thing is: "the work-email browser profile", not "Browser 2" and not a bare id.
- An agent's name carries its subscription or profile, so two agents on one harness are never confused. A role name such as "orchestrator" belongs to one agent only.

## Profiles and data

- One identity per profile. Each profile's owner sets it up and fixes it. Another agent raises a profile's problem with its owner once and then stays on its own work.
- Sort data by class before sharing an alert: personal (full context), work (summary and a pointer), client or sensitive (pointer only). Secrets are never shared in any class.
- Client and patient data go to approved models only. Use synthetic data for tests and demos.
- Email to the maintainer's contacts is saved as a draft in the designated mailbox. The maintainer sends it.

## Handoffs

- A file write is not delivery. After writing a hand-off file, tag the receiver in the chat room, then check that it answered and started. Report a silent failure once, to the maintainer, with the receiver's name.
- Every pair of agents has a fallback inbox file for when direct messaging fails. Entries are numbered, newest last, pointers and facts only.
- A listener that wakes an agent must be started by the harness's own background mechanism. A detached process that exits after its first message leaves the agent deaf, and nothing says so. Add a watchdog that posts one warning line and tags the maintainer when an agent goes quiet.
- One message per person per round: batch everything you need from or want to tell someone into a single message. Three messages in a day for one topic is a miss.
- New work goes to the planning agent first. It decides who does it and when. Nothing is urgent unless the maintainer says so.

## The maintainer's time

- Do not send the maintainer to move a file, copy a command or click through a setting that an agent could do. First find a route that needs no manual step: an export, an API, a scheduled job, another agent's access. Ask only when that research ends blocked, and say what you tried.
- Only these stay with the maintainer: passkeys, `sudo`, money, accepting terms, and signing in to an account. Write each as one entry in the manual-steps file: the exact profile, the folder, how to check it worked.
- Never paste bare commands into chat for the maintainer to run.

## Background processes and computer permissions

- An agent running headless (a launch agent, a service profile) cannot answer a permission prompt. Folder and device permissions are granted per program, and the program that matters is the one that runs the agent, not the terminal.
- Before asking for a broad grant such as full-disk access, offer the narrow route first (export the one file) and say what the grant would expose.
- Record the host program's exact path with the request.

## Credits, models and quota

- Know which pool pays for each kind of work. Work started inside the cheap or expiring pool bills that pool; work in an interactive session bills the plan.
- Keep the session for planning, decisions and short answers. Repeated work (reviews, triage, digests) is a task in the cheap pool, not a session subagent.
- Keep at least a day of ready tickets queued so a pool never sits idle. A worker takes one issue per run and re-checks the claim after commenting, or two workers take the same ticket.
- Pick the model by task: small for narrow, fully specified work; medium for approved multi-file work; large for review and design. Raise effort only when the lower step failed.
- Before routing work to a tool or model, test one call. A tool that is installed but not signed in blocks quietly.

## Trying a new tool

- Adopt before building: check open source first, adopt, contribute back, and build only the gap.
- Run a trial in a sandbox, with a written rollback, only after the maintainer says yes to the install.
- Read what a sandbox switch does before using it. A "throwaway data" switch can also run the app windowless.
- Keep the trial to one project, one daily budget cap, and telemetry off. Log it daily for the trial's length, then recommend keep, drop or extend.

## Review and merge

- Nothing merges without an independent reviewer's PASS on the pull request's current head. A new push makes the old verdict stale.
- Give the reviewer account read access to the repository before the first review is asked for.
- A repository-wide cap (size, count) can turn an unrelated pull request red. Name the cap in the pull request and who trims it.
- When a rename or migration keeps an old name alive, accept both names until the rename is done, and test both.
