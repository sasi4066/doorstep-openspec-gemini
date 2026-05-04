## ADDED Requirements

### Requirement: Cloud Data Persistence
The system SHALL store all user and application data in Firebase Firestore, ensuring data is persistent across devices and browser sessions.

#### Scenario: Data Storage in Firestore
- **WHEN** a vendor registers or logs a delivery
- **THEN** the data SHALL be saved to the respective Firestore collection instead of local storage.

### Requirement: Unique Vendor Identification
The system SHALL assign a unique, auto-generated ID to each vendor upon registration.

#### Scenario: Vendor ID Generation
- **WHEN** a new vendor account is created
- **THEN** the system SHALL generate a unique document ID in the `vendors` collection.
