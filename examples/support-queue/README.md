# Support Queue — incident triage demo

A runnable, dependency-free engineering exercise for support teams: prioritise open incidents by deadline, show breached service targets and resolve incidents from a browser interface.

## Open without installing anything

[Open the standalone HTML file on GitHub](standalone.html), use **Download raw file**, then open the downloaded file in your browser. The file embeds the same business rules as the modular application and makes no network requests. Invoice storage depends on the browser's local-file storage policy. The modular HTTP-server instructions below remain the recommended development setup.

## Run locally

From this directory, run `python3 -m http.server 8000` and open http://localhost:8000. Add tickets with different priorities and resolve them. Data is intentionally in memory and resets when the page reloads.

Run automated business-rule checks with Node.js 18+:

```sh
node queue.test.mjs
```

## Design

- Pure deadline calculation in `queue.mjs`, independent of UI.
- Injected clock for deterministic tests.
- Sample targets: urgent 60 minutes, high 240, normal 480, low 1440.
- Earliest deadline first; resolved tickets excluded from active queue.
- Invalid priorities, duplicate IDs and invalid timestamps rejected.
- Browser text rendered with textContent, not HTML injection.

## Validation

Eight automated rule checks are included: boundary, pre-deadline, resolved exclusion, ordering, empty input, duplicate IDs, invalid priority, and future timestamp. The same rule functions and assertions passed during generation. The browser interface has not been manually acceptance tested.

## Scope and provenance

Created as an AI-assisted portfolio exercise on 1 December 2026. No historical client deployment, user adoption, or independent authorship is claimed. Uses fictional ticket data only. This is not a production helpdesk: authentication, persistence, audit logs, escalation and business-hours calendars are not implemented.
