## Context

The `vendor-login.html` page currently exists as a placeholder. This design outlines the transformation into a dual-purpose (Login/Registration) interface with 4-digit PIN authentication.

## Goals / Non-Goals

**Goals:**
- Implement a mobile-first authentication UI.
- Use LocalStorage to simulate a vendor database and session management (for MVP/prototype).
- Provide clear feedback for validation errors (PIN mismatch, wrong PIN).

**Non-Goals:**
- Server-side database implementation (will be mocked in client-side storage for now).
- Real WhatsApp API integration (will use `wa.me` links).
- Complex biometric auth (FaceID/TouchID).

## Decisions

- **UI State Management**: Single page (`vendor-login.html`) with two visible states (Login vs. Register) toggled via JavaScript.
  - **Rationale**: Faster transitions and simpler logic for a lightweight web app.
- **Data Storage**: `localStorage` will store an object mapping mobile numbers to vendor profiles (`{name, pin}`).
  - **Rationale**: Frictionless for prototype; avoids backend setup while proving the user flow.
- **Session Persistence**: If "Stay logged in" is checked, store the current mobile number in a `doorstep_session` key in `localStorage`.
  - **Rationale**: Simple, effective way to keep users logged in across page reloads and browser restarts.
- **PIN Input**: Use `<input type="number" pattern="[0-9]*" inputmode="numeric" maxlength="4">`.
  - **Rationale**: Triggers the numeric keypad on mobile devices, ensuring the best user experience.

## Risks / Trade-offs

- [Risk] LocalStorage is insecure for sensitive data → [Mitigation] For the prototype, the risk is acceptable as the data is not financial; future versions will move to server-side auth with encrypted tokens.
- [Risk] Clearing browser cache logs out the user → [Mitigation] This is standard behavior for web apps; vendors will need to re-enter their PIN.
