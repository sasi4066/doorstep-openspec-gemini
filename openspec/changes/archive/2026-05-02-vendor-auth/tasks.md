## 1. UI Implementation

- [x] 1.1 Update `vendor-login.html` with a centered, mobile-first container.
- [x] 1.2 Implement the Login form (Mobile Number, PIN, "Stay logged in" checkbox).
- [x] 1.3 Implement the Registration form (Name, Mobile Number, PIN, Confirm PIN).
- [x] 1.4 Add a toggle switch/link to switch between Login and Registration views.

## 2. Logic & Persistence

- [x] 2.1 Implement the Registration logic: validate PIN match, save to `localStorage`.
- [x] 2.2 Implement the Login logic: verify against `localStorage`, handle errors.
- [x] 2.3 Implement session management: save session to `localStorage` if requested.
- [x] 2.4 Add "Forgot PIN" link that opens a WhatsApp URL (`wa.me`).

## 3. Verification

- [x] 3.1 Verify a new vendor can register and is redirected/logged in.
- [x] 3.2 Verify PIN mismatch prevents registration.
- [x] 3.3 Verify existing vendor can log in with correct PIN.
- [x] 3.4 Verify "Stay logged in" persists across page reloads.
