# Doorstep

**Your Daily Essentials, Delivered & Tracked.**

Doorstep is a frictionless ledger designed to replace messy WhatsApp tracking and physical notebooks for local vendors and gated community residents. It provides a simple, trust-based interface for managing daily deliveries (milk, water, newspapers, etc.) and tracking payments.

## 🚀 Features

- **Vendor Portal**: Mobile-first registration, connection request management, and customer listing.
- **Resident Dashboard**: Vendor search (by mobile/name), connection requests, and status tracking.
- **Admin Dashboard**: PIN-protected oversight for vendor approvals, society management, and system metrics.
- **Firebase Backend**: Real-time data storage via Firestore with zero server-side maintenance.

## 🛠 Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, and ES Modules.
- **Backend**: Firebase Firestore.
- **Dependency Management**: Native browser Import Maps (no build step required).

## 🧪 How to Test

### 1. Local Server Requirement
Due to browser security (CORS) and the use of ES Modules, you **cannot** open the `.html` files directly from your file system (`file://`). You must serve them via HTTP.

**Recommended methods:**
- **Node.js**: `npx serve .`
- **Python**: `python -m http.server 8000`
- **VS Code**: Use the "Live Server" extension.

### 2. Testing Roles

#### Admin Setup
1. Open `admin.html`.
2. Login using the default PIN (configured in Firestore `admin/config`).
3. Use the dashboard to add "Societies" (e.g., "Green Valley", "Skyline Apartments").

#### Vendor Flow
1. Open `vendor-login.html` -> "Register here".
2. Submit a registration request.
3. **Switch to Admin**: Go to `admin.html`, find the pending vendor, and click **Approve**.
4. **Switch back to Vendor**: Login with your mobile and PIN to access the dashboard.

#### Resident Flow
1. Open `resident-login.html` and "login" (Note: Resident registration is currently handled via simple local session for the MVP).
2. Search for the Vendor you just approved.
3. Click **Connect**.
4. **Switch to Vendor**: Refresh your dashboard to see the resident's request and click **Approve**.

## 📁 Project Structure

- `index.html`: Landing page.
- `vendor-login.html`: Vendor portal (login/registration).
- `vendor-dashboard.html`: Vendor management interface.
- `resident-login.html`: Resident portal.
- `resident-dashboard.html`: Resident vendor search and tracking.
- `admin.html`: Unified admin interface.
- `firebase-config.js`: Centralized Firebase configuration.

## 🤖 AI-Assisted Development

This project follows **Karpathy Mode** and uses **OpenSpec** for rigorous, spec-driven development.

### 🧠 Karpathy Guidelines
We prioritize surgical precision and simplicity. All AI-assisted changes must:
1. **Think Before Coding**: State assumptions and surface tradeoffs before implementation.
2. **Simplicity First**: Write the minimum code necessary. No speculative features or abstractions.
3. **Surgical Changes**: Touch only what is required. Match local style and clean up only your own mess.
4. **Goal-Driven**: Define success criteria and verify through testing.

Full guidelines are available in `GEMINI.md`.

### 🛠 OpenSpec
OpenSpec is used to manage project requirements and implementation tasks.

#### 1. Installation
Install the OpenSpec CLI globally:
```bash
npm install -g @fission-ai/openspec@latest
```

#### 2. Usage with Gemini CLI
The project includes custom commands (under `.gemini/commands/opsx`) to orchestrate OpenSpec:
- `/opsx:propose`: Create a new change with proposal, design, and tasks.
- `/opsx:apply`: Start implementing tasks for a specific change.
- `/opsx:explore`: Investigate or clarify requirements.
- `/opsx:archive`: Finalize and archive a completed change.

Specifications are located in the `openspec/specs/` directory.
