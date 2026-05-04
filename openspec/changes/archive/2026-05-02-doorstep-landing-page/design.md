## Context

Doorstep is a frictionless daily delivery utility. This design covers the initial landing page which serves as the entry point for both Vendors and Residents.

## Goals / Non-Goals

**Goals:**
- Provide a clear, professional landing page.
- Direct users to their respective portals (Vendor vs Resident).
- Maintain a lightweight, fast-loading experience.

**Non-Goals:**
- Implementation of the login or signup forms.
- Authentication logic.
- Backend database integration.

## Decisions

- **Tech Stack**: Vanilla HTML/CSS.
  - **Rationale**: Keeps the application lightweight and ensures maximum compatibility across mobile devices without the need for a framework build step.
- **Styling**: Centered layout with a focus on readability and clear call-to-action buttons. Use a "mobile-first" approach as vendors will primarily use this on the go.
- **Routing**: Client-side links (`<a>` tags styled as buttons) to `vendor-login.html` and `resident-login.html`.

## Risks / Trade-offs

- [Risk] Redirecting to non-existent pages → [Mitigation] Create placeholder files for `vendor-login.html` and `resident-login.html` to avoid 404s during initial testing.
