## ADDED Requirements

### Requirement: Product Value Proposition
The system SHALL display a clear value proposition for Doorstep, emphasizing its role as a frictionless ledger for daily deliveries.

#### Scenario: Displaying the brand and mission
- **WHEN** the user visits the root index page
- **THEN** they SHALL see the headline "Your Daily Essentials, Delivered & Tracked" and a description mentioning it replaces WhatsApp tracking and physical notebooks.

### Requirement: User Role Selection
The system SHALL provide distinct entry points for the two primary user roles: Vendors and Residents.

#### Scenario: Vendor entry point
- **WHEN** the user clicks the "I am a Vendor" button
- **THEN** the system SHALL redirect them to `vendor-login.html`.

#### Scenario: Resident entry point
- **WHEN** the user clicks the "I am a Resident" button
- **THEN** the system SHALL redirect them to `resident-login.html`.
