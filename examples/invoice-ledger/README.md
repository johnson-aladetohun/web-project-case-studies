# Invoice Ledger

A runnable browser-based invoice and payment-recording exercise. It demonstrates integer money arithmetic, partial settlements, payment idempotency, persistent browser state, and a simple responsive interface.

## Open without installing anything

[Open the standalone HTML file on GitHub](standalone.html), use **Download raw file**, then open the downloaded file in your browser. The file embeds the same business rules as the modular application and makes no network requests. Invoice storage depends on the browser's local-file storage policy. The modular HTTP-server instructions below remain the recommended development setup.

## Run

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 from this folder. The sample invoice starts at EUR 100. Record a payment of EUR 30 with reference `demo-1`, then repeat it to verify the balance stays at EUR 70. A conflicting amount for that reference or an overpayment is rejected. Items lock once a payment is recorded. Export the fictional ledger as JSON or reset the demo.

## Test

```sh
node ledger.test.mjs
```

The 14 assertions cover currency parsing, exact totals, partial and full settlement, duplicate payment references, overpayments, input validation and immutability. All 14 passed against the same business-rule functions during creation. Browser acceptance and hosted deployment are not yet verified.

## Architecture and trade-offs

- `ledger.mjs`: pure business rules, integer cents, deterministic validation.
- `index.html`: presentation and localStorage persistence; values rendered as text rather than HTML.
- `ledger.test.mjs`: dependency-free regression tests.
- No external requests, credentials, actual payment processing, personal information or client data are needed.

This is an AI-assisted engineering portfolio exercise created on 1 December 2026, not a previous client deployment or a claim of independent authorship. Local storage is not a trusted financial database. A production implementation would require server-side authorization, transactional storage, authenticated payment events, audit history, currency rules, tax handling and reconciliation.
