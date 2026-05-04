## Why

To transform Doorstep from a local prototype to a production-ready utility, data needs to be stored in a centralized, persistent cloud database. Firebase provides the necessary infrastructure for real-time synchronization, cross-device access, and a scalable backend.

## What Changes

- Replace `localStorage` with Firebase Firestore for data persistence.
- Implement a custom authentication flow using mobile number and 4-digit PIN stored in Firestore.
- Generate and use unique auto-generated IDs for vendors to link data across collections.
- Integrate the Firebase SDK into the application.

## Capabilities

### New Capabilities
- `firebase-core`: Handles Firebase SDK initialization and core connectivity.
- `cloud-storage`: Provides a centralized data storage layer using Firestore, replacing local browser storage.

### Modified Capabilities
- `vendor-auth`: **BREAKING** Migration from local storage-based auth to custom Firestore-based authentication.

## Impact

- `vendor-login.html`: Complete overhaul of the authentication logic.
- Data Model: Introduction of a structured Firestore schema.
- Dependencies: Addition of the Firebase SDK.
