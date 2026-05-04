## Why

The current vendor registration page has some UI inconsistencies. Specifically, the call-to-action button is labeled "Create my ledger" instead of "Register", and the "Forgot PIN" link appears during registration, which is unnecessary and confusing for new users.

## What Changes

- Change the registration button text from "Create My Ledger" to "Register".
- Hide the "Forgot PIN" link when the registration form is visible.

## Capabilities

### New Capabilities
(None)

### Modified Capabilities
- `vendor-auth`: Refining the UI requirements for vendor registration and login.

## Impact

- Modifies `vendor-login.html` and its associated JavaScript logic.
