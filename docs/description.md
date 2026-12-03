# Freeform for EmDash

Build forms, collect submissions, and act on them — without leaving EmDash.

**Try it live (no login):** Open the [Freeform Playground](https://test.emdash.solspace.net/playground) to build forms in your own session. Forms you create appear on [test.emdash.solspace.net](https://test.emdash.solspace.net/) and render at `/forms/<handle>` (e.g. `/forms/contact`).

![Freeform Forms Dashboard](https://raw.githubusercontent.com/solspace/emdash-freeform/main/screenshots/forms-dashboard.jpg)

### Form builder

![Freeform Form Builder](https://raw.githubusercontent.com/solspace/emdash-freeform/main/screenshots/form-builder.jpg)

- 13 field types: text, email, textarea, number, phone, date, checkboxes, radio, dropdowns, multi-select, hidden, and HTML blocks
- Row-based layout with per-field validation (length, pattern, min/max)
- An AI builder that creates and edits forms from a plain-English description
- Starter forms for contact and newsletter signup out of the box

### Submissions

- A searchable submissions inbox with pagination and full detail views
- AI submission briefs: intent, urgency, key facts, and a suggested next action
- CSV export for spreadsheets and reporting

### Automation & protection

- Email notifications with reusable templates (EmDash Host by default; optional Freeform SMTP / Resend)
- Privacy tooling: consent fields, retention auto-delete, export/delete submissions
- Signed webhooks (HMAC-SHA256) with automatic retries and a delivery log
- Spam scoring with honeypot + CSRF protection on every submission
- Optional MCP server so AI agents can manage forms and read submissions

Forms render on your site with the companion `@solspace/freeform-astro`
package, which ships unstyled components you theme with your own CSS.
