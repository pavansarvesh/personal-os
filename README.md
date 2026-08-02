# Personal OS

> An AI-powered personal operating system that captures information from multiple sources, understands it, prioritizes it, and turns it into actionable tasks and reminders.

---
opencode -s ses_03d1b7317ffeLorV2Grbxs9mQO
# Vision

Personal OS is designed to become a centralized executive assistant that continuously collects information from external sources, extracts meaningful insights using AI, and maintains a live dashboard of everything that requires attention.

The long-term goal is to eliminate manual task tracking by automatically converting incoming information into structured knowledge.

---

# Current Architecture

```
External Sources
│
├── WhatsApp
├── Gmail (Planned)
├── Calendar (Planned)
├── LinkedIn (Planned)
├── Discord (Planned)
└── Browser Capture

        │
        ▼

Connectors
│
├── WhatsApp (Baileys)
└── Future Connectors

        │
        ▼

FastAPI Backend
│
├── Capture API
├── Tasks API
├── Projects API
├── Dashboard API
├── AI Recommendation API
└── AI Health API

        │
        ▼

Gemini 3.5 Flash

        │
        ▼

Structured Outputs
│
├── Tasks
├── Reminders
├── Internship Opportunities
├── Deadlines
├── Events
└── Dashboard
```

---

# Technology Stack

## Backend

* FastAPI
* SQLModel
* PostgreSQL (Supabase)
* Gemini 3.5 Flash
* uv

## Connector

* TypeScript
* Baileys
* Axios
* dotenv

## Database

* Supabase PostgreSQL

---

# Completed Features

## Backend

### Task Management

* Create Task
* Read Tasks
* Update Task
* Archive Task
* Complete Task

### Task Events

Implemented complete task history.

Events currently recorded:

* created
* completed
* archived

Each event stores:

* task_id
* event_type
* created_at
* event_source

---

### AI

Implemented:

* AI Health Endpoint
* AI Recommendation Endpoint
* Gemini Provider
* AI Provider abstraction

Gemini is currently responsible for prioritization and executive summaries.

---

### Dashboard

Dashboard endpoint implemented.

Current focus is aggregating data from multiple integrations.

---

### Capture System

Incoming information is stored as captures before AI processing.

Current source:

* WhatsApp

Future sources:

* Gmail
* Browser
* LinkedIn
* Calendar

---

# WhatsApp Connector

Current implementation uses **Baileys**.

Completed:

* Authentication
* Multi-file auth persistence
* QR login
* Automatic reconnect
* Receive group messages
* Retrieve group metadata
* Retrieve sender
* Retrieve message content
* Retrieve timestamps

Current message pipeline:

```
WhatsApp

↓

Baileys

↓

Receive Message

↓

Group Metadata

↓

Normalize Event

↓

FastAPI Integration Endpoint
```

---

# Integration API

Implemented endpoint:

```
POST /api/v1/integrations/messages
```

Current behavior:

* receives WhatsApp message
* creates Capture entry
* stores source
* stores message content

---

# AI Flow (Current)

```
WhatsApp

↓

Capture

↓

Database

↓

AI Recommendation
```

---

# Planned AI Flow

```
Incoming Message

↓

Capture

↓

Gemini 3.5 Flash

↓

Extract

• Company
• Internship
• Deadline
• Application Link
• Required Action

↓

Decision

Ignore
Reminder
Task
Project Update

↓

Dashboard
```

---

# Current Repository Structure

```
backend/
    app/
        api/
        core/
        models/
        services/

connectors/
    whatsapp/
        src/
            client.ts
            config.ts
            index.ts

README.md
```

---

# Development Progress

## Phase 1 ✅

* Backend setup
* Database models
* Task CRUD
* Task Events
* AI Provider
* Dashboard API
* Capture API

Completed.

---

## Phase 2 🚧

WhatsApp Integration

Completed:

* Authentication
* QR Login
* Group Messages
* Automatic Reconnect
* Integration Endpoint

Remaining:

* Group filtering
* Event normalization
* Backend forwarding
* AI extraction

---

## Phase 3

Automatic AI Processing

Planned:

* Detect internship opportunities
* Detect deadlines
* Detect application links
* Create reminders
* Create tasks automatically

---

## Phase 4

Additional Integrations

Planned:

* Gmail
* Google Calendar
* LinkedIn
* Browser Extension
* Discord

---

# Guiding Principles

* Connect first, analyze later.
* All external information becomes a Capture before AI processing.
* Connectors only normalize and forward events.
* The backend owns all business logic.
* AI decides what is important.
* Every important event becomes structured data rather than remaining unstructured text.

---

# Installation

## Prerequisites

Install the following before starting:

* Python 3.11+
* Node.js 22+
* pnpm 11+
* uv
* PostgreSQL / Supabase
* Git

---

## Clone the Repository

```bash
git clone <repository-url>

cd personalOS
```

---

# Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
uv venv
```

Activate it.

Linux / macOS:

```bash
source .venv/bin/activate
```

Windows:

```powershell
.venv\Scripts\activate
```

Install dependencies:

```bash
uv sync
```

Create a `.env` file.

Example:

```env
DATABASE_URL=postgresql://...

DIRECT_URL=postgresql://...

GEMINI_API_KEY=your_api_key
```

Start the backend:

```bash
fastapi dev app/main.py
```

Backend will be available at:

```
http://localhost:8000
```

Swagger Documentation:

```
http://localhost:8000/docs
```

---

# WhatsApp Connector Setup

Navigate to the connector:

```bash
cd connectors/whatsapp
```

Install dependencies:

```bash
pnpm install
```

Create a `.env` file.

Example:

```env
BACKEND_URL=http://localhost:8000

MONITORED_GROUP_IDS=
```

Start the connector:

```bash
pnpm tsx src/index.ts
```

On first launch:

* A QR code will appear.
* Scan it using **WhatsApp → Linked Devices → Link a Device**.
* Authentication will be stored locally inside the `auth/` directory.

Subsequent launches will automatically reconnect using the saved session.

---

# Running the Project

Start the backend first.

```bash
cd backend

source .venv/bin/activate

fastapi dev app/main.py
```

Open another terminal.

Start the WhatsApp connector.

```bash
cd connectors/whatsapp

pnpm tsx src/index.ts
```

If everything is working correctly you should see:

Backend

```
INFO: Application startup complete.
```

Connector

```
🚀 Starting WhatsApp connector...

✅ Connected
```

---

# First-Time Configuration

1. Run the connector.
2. Scan the QR code.
3. Send a message inside the WhatsApp group you want to monitor.
4. Copy the printed Group ID.
5. Add the Group ID to:

```env
MONITORED_GROUP_IDS=
```

Restart the connector.

Only messages from configured groups will be processed.

---

# Repository Structure

```
personalOS/

├── backend/
│   ├── app/
│   ├── pyproject.toml
│   └── uv.lock
│
├── connectors/
│   └── whatsapp/
│       ├── src/
│       ├── auth/
│       ├── package.json
│       └── .env
│
└── README.md
```

---

# Development Workflow

1. Start the backend.
2. Start the WhatsApp connector.
3. Receive WhatsApp messages.
4. Store messages as Captures.
5. Process Captures using Gemini.
6. Create Tasks, Reminders, or Dashboard items.

---

# Current Status

| Component                 | Status |
| ------------------------- | ------ |
| Backend                   | ✅      |
| Database                  | ✅      |
| Gemini Integration        | ✅      |
| Dashboard API             | ✅      |
| Task CRUD                 | ✅      |
| Task Events               | ✅      |
| WhatsApp Authentication   | ✅      |
| WhatsApp Message Receiver | ✅      |
| Capture Pipeline          | ✅      |
| AI Extraction             | 🚧     |
| Automatic Task Creation   | 🚧     |
| Dashboard Intelligence    | 🚧     |
