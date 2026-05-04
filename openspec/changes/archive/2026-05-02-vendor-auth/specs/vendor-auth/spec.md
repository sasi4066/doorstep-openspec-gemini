## ADDED Requirements

### Requirement: Vendor Registration
The system SHALL allow new vendors to register by providing their name, mobile number, and a 4-digit PIN.

#### Scenario: Successful registration
- **WHEN** the user provides a valid name, 10-digit mobile number, and matching 4-digit PINs
- **THEN** the system SHALL create the account and automatically log the user in.

#### Scenario: Registration with PIN mismatch
- **WHEN** the user enters different values in the "Enter PIN" and "Confirm PIN" fields
- **THEN** the system SHALL display an error message and prevent registration.

### Requirement: Vendor Login
The system SHALL allow registered vendors to log in using their mobile number and 4-digit PIN.

#### Scenario: Successful login
- **WHEN** the user enters a registered mobile number and the correct 4-digit PIN
- **THEN** the system SHALL grant access to the vendor dashboard.

#### Scenario: Incorrect login credentials
- **WHEN** the user enters an incorrect PIN or an unregistered mobile number
- **THEN** the system SHALL display an error message and increment a failed attempt counter.

### Requirement: Session Persistence
The system SHALL allow vendors to stay logged in across browser sessions if they select the "Stay logged in" option.

#### Scenario: Persistent login enabled
- **WHEN** the user logs in with the "Stay logged in" checkbox checked
- **THEN** the system SHALL store a persistent token in local storage that allows future access without re-entering credentials.

### Requirement: PIN Recovery
The system SHALL provide a way for vendors to recover access if they forget their PIN.

#### Scenario: Initiate recovery via WhatsApp
- **WHEN** the user clicks "Forgot PIN"
- **THEN** the system SHALL open the WhatsApp application with a pre-filled message addressed to the Doorstep support number.
