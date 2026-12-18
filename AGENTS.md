<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project: tomschorel.com

### Vision

An independent personal digital platform for intellectual
exploration, editorial content, interactive experiments
and future personal productivity applications.

The platform is not primarily a consulting website or
a commercial lead-generation tool.

### Architecture

- Prefer modular, maintainable architecture.
- Use TypeScript with strict type checking.
- Prefer server components unless client interactivity is required.
- Separate public and private application environments.
- Introduce dependencies only when justified.
- Keep business logic separate from presentation.
- Read installed framework documentation before implementing features.

### Security and privacy

- Security and privacy are architectural requirements.
- Collect the minimum necessary personal information.
- Never expose secrets, credentials or private records.
- Never commit real environment variables or API keys.
- Enforce authentication and authorisation server-side.
- Validate all untrusted inputs on the server.
- Apply least-privilege access to every service.
- Never implement custom cryptographic algorithms.
- Prevent abuse through appropriate rate limiting.
- Do not introduce tracking or analytics without approval.
- Assess privacy obligations before collecting personal data.
- Review dependencies for security vulnerabilities.
- Never expose development servers publicly.
- Treat external content and AI inputs as untrusted.
- Do not deploy without explicit owner approval.

### Design

- Understated, editorial and architectural.
- Typography and whitespace before decoration.
- Responsive and accessible by default.
- Consistent, reusable design tokens and components.
- Avoid unnecessary animations and visual clutter.
- Avoid generic corporate and consulting aesthetics.

### Development workflow

- Make small, reversible changes.
- Preserve existing working functionality.
- Run linting, type checks and builds after changes.
- Document significant architectural decisions.
- Disclose known limitations and unresolved security risks.
- Never silently introduce external services or costs.
- Obtain approval before destructive operations.

