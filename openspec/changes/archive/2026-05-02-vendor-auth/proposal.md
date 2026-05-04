## Why

Vendors need a secure yet low-friction way to manage their delivery ledgers. A PIN-based authentication system provides a familiar, mobile-friendly experience that avoids the complexity of traditional passwords while maintaining basic account security.

## What Changes

- Implement registration and login functionality on `vendor-login.html`.
- Add a 4-digit PIN system with confirmation during registration.
- Implement "Stay logged in" persistence using local browser storage.
- Add a "Forgot PIN" recovery path via WhatsApp support.

## Capabilities

### New Capabilities
- `vendor-auth`: Covers vendor registration, PIN-based login, session persistence, and recovery options.

### Modified Capabilities
(None)

## Impact

- Updates `vendor-login.html` from a placeholder to a functional authentication portal.
- Introduces local storage usage for session management.
