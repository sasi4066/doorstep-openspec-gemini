## 1. Firebase Setup

- [x] 1.1 Include Firebase SDK scripts in `vendor-login.html`.
- [x] 1.2 Initialize Firebase with project configuration.
- [x] 1.3 Create a separate `firebase-config.js` or include config directly in the script for simplicity.

## 2. Authentication Refactoring

- [x] 2.1 Refactor `saveVendor` to use Firestore `addDoc` to the `vendors` collection.
- [x] 2.2 Refactor `getVendors` (or equivalent) to use Firestore `query` for mobile number validation.
- [x] 2.3 Refactor Login logic to verify PIN against Firestore data.
- [x] 2.4 Update session management to store the auto-generated Firestore document ID.

## 3. UI & Feedback

- [x] 3.1 Update error messages for Firebase-related failures (e.g., connection issues).
- [x] 3.2 Ensure the "Register" button and "Forgot PIN" visibility logic remains intact.

## 4. Verification

- [x] 4.1 Verify a new vendor can register and their data appears in Firestore with a unique ID.
- [x] 4.2 Verify an existing vendor can log in using their Firestore credentials.
- [x] 4.3 Verify that "Stay logged in" correctly stores the Firestore ID in local storage.
