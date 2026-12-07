# Changelog

All notable changes to the Freeform plugin for EmDash are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.4.10] — 2026-12-07

### Changed

- Re-release of `1.4.9` to trigger a fresh EmDash registry assessment after `1.4.9` hit a transient `required-coverage-unavailable` labeler timeout.

## [1.4.9] — 2026-12-07

### Changed

- Updated registry listing summary (`emdash-plugin.jsonc`) and Overview description (`docs/description.md`).
- Removed the live demo / ephemeral playground links from `README.md` (bundled inside the release tarball) so automated release moderation can pass cleanly.

### Fixed

- Includes the `@solspace/freeform-astro` playground session cookie forwarding fix on `SELF` fetches and the field-handle validation from `1.4.7`/`1.4.8`.

## [1.4.8] — 2026-12-03

### Changed

- Registry listing description drops the ephemeral playground “try it live / no login” copy so listing moderation can auto-pass again.

### Fixed

- Same field-handle enforcement as 1.4.7 (empty / invalid / duplicate handles blocked in builder and `save-form`).

## [1.4.7] — 2026-12-03

### Fixed

- **Field handles required** — builder and `save-form` reject empty, invalid, or duplicate field handles (cannot save a renamed field with a blank handle).

### Changed

- Documented Freeform playground URLs in the registry description (held in listing review).

## [1.4.6] — 2026-11-27

### Security

- **SMTP TLS** — direct SMTP no longer disables certificate verification (`rejectUnauthorized: true`).
- **AI defaults** — starter Contact seed no longer enables chat / agent discovery / agent submit (all remain off until Protection toggles).

### Changed

- Default email provider is **EmDash Host** (was SMTP when unset).
- Docs/README accurately describe optional Freeform SMTP/Resend vs EmDash Host mail.

## [1.4.5] — 2026-11-23

### Changed

- Registry form-builder screenshot refreshed.

## [1.4.4] — 2026-11-23

### Security

- **AI chat** — per-IP rate limit runs before the LLM call; message count/length capped; client `salesContext` / `siteName` ignored (use form Protection → AI chat & agents). Chat is **off by default** per form.
- **Agent submit** — requires `access.agentSubmitEnabled`; Turnstile token required when the form has Turnstile; missing IP no longer bypasses the rate limit (shared `no-ip` bucket).
- **Agent discovery** — `list-public-forms` / manifests / prefill only include forms with `access.agentDiscoverable`.
- **Demo seed** — no longer runs from public or agent routes (install + admin only). Optional Settings → AI & spam toggle to skip the starter Contact form.

### Added

- Per-form **AI chat & agents** controls on the Protection tab (chat, agent list, agent submit, server-owned sales context).
- Registry **cover/banner** image (`release.artifacts.banner` → `banner.jpg`).
- Registry screenshots refreshed to Forms dashboard + Form builder only.

### Changed

- `<FreeformChat>` no longer sends `salesContext` / `siteName` to the API (props deprecated). Enable chat and set context on the form in admin.
- Starter Contact form (when seeded) leaves chat / agent access off (enable under Protection if needed).

## [1.4.3] — 2026-11-19

### Changed

- **Forms list loading state** — while forms load, the list shows placeholder rows (table) and placeholder cards (cards view) instead of an empty table under the column headers; the "Loading forms…" line is removed

## [1.4.2] — 2026-11-19

### Changed

- **Admin dialogs** — Submissions delete / Move to Trash, Generate with AI, Send Test Email, New/Edit notification, Bulk Option Editor, and the Webhooks / AI confirms use the EmDash `LayerDialog` shell (`ConfirmDialog` mirrors EmDash 1.5: double-press guard, inline errors, dismiss disabled while pending)
- **Plugin identity** — display name is now "Freeform" in the Plugins list; Forms sidebar icon is `note-pencil`, Submissions is `tray`, and the registry page is labelled "Forms"

### Added

- Monochrome Freeform icon mask in `src/admin-ui/freeform-icon-mask.svg` (not used by the sidebar yet; EmDash sidebar only supports Phosphor icon names)

## [1.4.1] — 2026-11-16

### Fixed

- **Sandbox boot** — stop importing `PluginRouteError` from bare `"emdash"` (isolate shim only exports `definePlugin`); use a local shape-compatible error so registry installs boot in workerd / Cloudflare Workers

## [1.4.0] — 2026-11-16

### Added

- **Settings Save chrome** — AI / Email / Templates / Webhooks detail pages use EmDash `SaveButton` (Saved → blue Save) with dirty tracking
- **Form builder header Save** — same Saved/Save pattern as posts & settings; centered Layout · Notifications · Protection · Settings tabs
- **Drop settle animation** — palette fields fade into the dropzone (no fly-back to the left menu) with a short settle pulse on the new field

### Changed

- **Submissions** — EmDash posts-style filters (`FfFilterSelect`), data table, and `⋯` row menu with danger trash
- **Templates & Webhooks lists** — `FfDataTable` + row actions + status switches aligned with EmDash list pages
- **Form builder polish** — Validation Rules default-open and unclipped; Protection toggles on the right (`FfSwitchRow`); Sample field preview removed; header card-color pickers removed (accent stays in Settings)
- **Light mode palette** — cool EmDash/Kumo neutrals (elevated / tint / soft line) instead of warm cream; UI accent follows `--color-kumo-brand`; list titles use `text-kumo-link` like Pages/Posts
- **Builder surfaces** — white ringed palette chips & field previews; softer tab track; selection/focus match current EmDash admin chrome
- **Forms toolbar** — search capped at EmDash width (`w-64`); List/Cards toggle includes Phosphor icons

## [1.3.0] — 2026-11-07

### Changed

- **EmDash 1.5 support** — peers/deps on `emdash` / `@emdash-cms/admin` `>=1.5.0`, `@cloudflare/kumo` `>=2.15.0`; notification mail typed against exported `EmailMessage`; EmDash Host transport documents Settings → Email (built-in SMTP / Cloudflare / plugins)
- **Admin UX overhaul** — Forms / Submissions / Settings chrome aligned with EmDash posts & SEO patterns (fewer borders, denser panels, Phosphor field icons)
- **Forms dashboard** — List/Cards toggle persisted; cards keep accent tint at rest with a soft mouse-follow spotlight and larger titles
- **Dialogs** — Notification + Generate with AI use EmDash edit-dialog shell (`max-h` + `sm:w-[32rem]`); confirms use centered Kumo Dialog
- **Row actions** — `…` menus use Kumo `DropdownMenu` (portaled) so they no longer clip inside cards/tables
- **Starter template select** — Phosphor `CaretDown` overlay matching EmDash locale switcher
- Form builder: Theme lives under Settings (header color swatches kept); canvas handle/type pills removed; Settings/Protection denser like SEO

## [1.2.0] — 2026-10-30

### Added

- **EmDash 1.4+ support** — verified compatibility and compiled with EmDash `1.4.0` and `@emdash-cms/admin` `1.4.0`
- **Marketplace screenshots & media artifacts** — high-resolution UI screenshots bundled into release artifacts and embedded in registry description
- **Production demo updates** — dark mode showcase gallery, clean form card layouts, click-to-open nav menu, and direct documentation links

## [1.1.1] — 2026-10-30

### Added

- **Marketplace screenshots & media artifacts** — bundled high-resolution UI screenshots into release artifacts (`release.artifacts.screenshots`) and embedded live images into the registry marketplace description and repo documentation

## [1.1.0] — 2026-10-30

### Added

- **Email service providers** — Settings panel for direct SMTP, Resend, SendGrid, Postmark, and webhook delivery (alongside EmDash’s email pipeline when available)
- **Form builder upgrades** — field options editor, real-time field preview cards, and custom field icon rendering
- **Webhooks & notifications** — attachment manager polish, webhook secret rotation, and delivery logs in the React admin
- **Showcase demo site** (companion `emdash-cms`) — dark-mode gallery on `/`, form pages on `/forms/[handle]`, and docs link

### Changed

- `@solspace/freeform-astro` **1.1.0** — streamlined form rendering (no prompt cue text) and Cloudflare Workers `SELF` service binding support for same-origin SSR fetches

## [1.0.1] — 2026-10-26

### Fixed

- `@solspace/freeform-astro` same-origin form fetch on Cloudflare Workers now uses the `SELF` service binding (avoids false “Form not found” during SSR)
- Built-in Admin Notify subject: `{{form_name}}` spacing (no space after `{{`)

## [1.0.0] — 2026-10-26

### Added

- React admin shell (Forms · Submissions · Settings) with Freeform brand color and icon
- Native DnD form builder: layout, field props, starter templates, Notifications / Protection tabs
- Email templates CRUD in Settings with built-in Admin Notify and Submitter Receipt
- Per-form notification attachments (submitter field or custom recipient)
- Webhooks React UI: create, pause, rotate secret, delivery log
- Cloudflare Turnstile on public forms (render + verify) alongside honeypot
- Consent field type with evidence stored on submission
- Per-form privacy notice, retention auto-delete cron, and opt-in IP storage
- Submissions detail drawer, CSV export, and hard delete
- Form card colors / tinted backgrounds; AI generate multi-row layout reflow
- Agent submit path delivers signed webhooks (parity with public submit)
- Privacy docs (`docs/privacy.md`)

### Changed

- OpenAI-first AI Settings (generate, spam score, brief) with clearer 401 / Settings link UX
- Registry bundle kept under the 128 KB per-file limit

## [0.1.4] — 2026-10-20

### Added

- Official Freeform icon (from Solspace Freeform for Craft) shown on the registry listing.
- Registry listing sections: long description, installation, FAQ, and security docs.

### Changed

- New registry description and keywords; listing now requires EmDash ≥ 1.0.0.
- Built against EmDash 1.3.1 / plugin-cli 0.13.4.

## [0.1.3] — 2026-06-09

### Changed

- Registry publisher transferred to Solspace (`did:plc:tsp7az5h6qsqjzqsgz37wonx`).

## [0.1.2] — 2026-06-09

### Changed

- Registry publish CI: CDN propagation wait and version/tag alignment checks.

## [0.1.1] — 2026-06-09

### Changed

- Registry publish CI: npm tarball mirror and credential handling fixes.

## [0.1.0] — 2026-06-09

### Added

**Form builder**
- Form management via Block Kit admin UI: create, edit, delete forms
- 13 field types: `text`, `email`, `textarea`, `number`, `phone`, `date`, `checkbox`, `checkbox_group`, `radio`, `select`, `multi_select`, `hidden`, `html`
- Per-field validation: `minLength`, `maxLength`, `pattern`/`patternError` for text types; `min`/`max` for number and date
- Row-based layout: up to 4 fields side-by-side per row
- Form handles as stable public references (`<FreeformForm formId="contact" />`)
- AI form builder via Claude Haiku — describe a form, fields are added automatically; understands all field types and validation rules
- Manual field add/remove controls alongside AI builder
- `defaultValue` support on all field types including pre-checked checkboxes, pre-selected options, and pre-filled text
- Success message per form

**Submissions**
- Submission storage with cursor-based pagination (25/page)
- Submission detail view with full field values, AI-generated brief, and visitor page journey
- AI brief on every submission: intent, urgency, key facts, suggested next action
- Visitor journey tracking (pages visited before submitting)
- CSRF protection + honeypot spam field on all forms
- URL-based form prefill via query parameters

**Spam filtering**
- AI-powered spam scoring (0–10) on every submission via Claude Haiku
- Global default threshold with per-form overrides
- Scores stored on submissions; nothing auto-rejected
- MCP `archive_spam_submissions` tool for bulk archiving

**Email notifications**
- Global reusable notification templates (Mustache syntax)
- Per-form notification assignments with recipient type: submitter email field or fixed address
- HTML and plain-text template formats
- Spam-scored submissions above threshold skip notifications

**Webhooks**
- Outbound HTTPS POST on every form submission
- HMAC-SHA256 signed (`X-Freeform-Signature: sha256=...`)
- Per-webhook or all-forms scope
- Automatic retry with exponential backoff: 1 min → 5 min → 15 min (3 retries)
- KV delivery log (last 20 per webhook)
- Secret rotation without downtime
- Admin UI: add, pause/resume, delete, view log, rotate secret

**CSV export**
- Signed short-lived download URLs (15 min expiry)
- Per-form exports with one column per field handle
- Multi-form exports with a `data_json` column
- Filterable by date range, spam score, archived status, or explicit submission ID list

**MCP server** (via `emdash-freeform-mcp` companion Worker)
- 25 tools covering forms, submissions, notifications, spam settings, and webhooks
- Bearer token authentication (EmDash PAT)
- Proxy-ready via `SOLSPACE_PROXY_MODE` environment variable

### Technical

- `format: "standard"` — marketplace-compatible, runs in EmDash V8 sandbox
- Block Kit admin UI only (no React, no custom JS in browser)
- Storage: EmDash generic JSON+indexes KV API (5 collections: forms, submissions, templates, notificationAssignments, webhooks)
- Network: `network:request:unrestricted` for Anthropic API + webhook delivery
- `email:send` capability for notification emails
- `cron` hook for webhook retry processing (runs every minute)
- Idempotent demo seed via KV flag (`seed:contact_v1`) — works on both marketplace install and trusted-plugin first-load

[1.1.0]: https://github.com/solspace/emdash-freeform/releases/tag/freeform/v1.1.0
[1.0.1]: https://github.com/solspace/emdash-freeform/releases/tag/freeform/v1.0.1
[1.0.0]: https://github.com/solspace/emdash-freeform/releases/tag/freeform/v1.0.0
[0.1.0]: https://github.com/solspace/emdash-freeform/releases/tag/freeform/v0.1.0
