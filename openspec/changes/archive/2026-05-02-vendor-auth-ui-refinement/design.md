## Context

The vendor registration and login forms are co-located on `vendor-login.html`. The current UI needs minor adjustments to button labeling and conditional visibility of the recovery link.

## Goals / Non-Goals

**Goals:**
- Update registration button text.
- Implement conditional visibility for the "Forgot PIN" link based on the active form.

## Decisions

- **Button Text Update**: Directly update the text content of the registration submit button in `vendor-login.html`.
- **Conditional Visibility**:
  - Add a class (e.g., `hidden`) to the "Forgot PIN" link or its container when the registration form is shown.
  - Remove the class when the login form is shown.
  - Update the existing `showRegister` and `showLogin` event listeners in `vendor-login.html` to handle this visibility toggle.

## Risks / Trade-offs

- (None identified for these minor UI tweaks)
