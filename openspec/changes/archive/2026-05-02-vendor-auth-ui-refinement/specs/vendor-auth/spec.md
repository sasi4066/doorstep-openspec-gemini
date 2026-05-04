## MODIFIED Requirements

### Requirement: Vendor Registration
The system SHALL allow new vendors to register by providing their name, mobile number, and a 4-digit PIN. The registration button SHALL be labeled "Register".

#### Scenario: Successful registration
- **WHEN** the user provides a valid name, 10-digit mobile number, and matching 4-digit PINs
- **THEN** the system SHALL create the account and automatically log the user in.

#### Scenario: Registration with PIN mismatch
- **WHEN** the user enters different values in the "Enter PIN" and "Confirm PIN" fields
- **THEN** the system SHALL display an error message and prevent registration.

### Requirement: PIN Recovery
The system SHALL provide a way for vendors to recover access if they forget their PIN. This option SHALL only be visible during the login flow.

#### Scenario: Initiate recovery via WhatsApp
- **WHEN** the user clicks "Forgot PIN"
- **THEN** the system SHALL open the WhatsApp application with a pre-filled message addressed to the Doorstep support number.

#### Scenario: Recovery visibility
- **WHEN** the user is viewing the registration form
- **THEN** the "Forgot PIN" link SHALL NOT be visible.
