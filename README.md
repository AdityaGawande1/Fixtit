# FixIt — Smart Facilities Operations

**Tagline:** Report it. Track it. Resolved.  
**Positioning:** Maintenance, without the chaos.

FixIt is a role-based facilities maintenance platform for shared spaces, campuses, residential communities, offices, hotels and hospitals. Users submit requests, operations teams control the workflow, technicians update work in the field, and AI-assisted support helps people troubleshoot safely and check request progress.

## Product modules

### User workspace
- Create and track maintenance requests with unique `FX-XXXXXXXX` ticket IDs.
- See submission, assignment, start and completion timestamps with a status timeline.
- Cancel eligible Pending or Assigned requests.
- Rate a technician from 1–5 stars after resolution and leave feedback.
- Use FixIt Help for guided troubleshooting and request-status lookups.
- Get AI-assisted category and priority suggestions while submitting a request.

### Admin operations
- Operations overview and live request queue.
- Search requests by ticket ID, issue, location or requester; filter by status.
- Add technicians with specialization and contact details.
- View technician workload, completed jobs and customer rating averages.
- View users and open each user's request history.
- Deactivate/reactivate user and technician accounts. Deactivation preserves historic requests and ratings.
- Assign/reassign technicians, edit request details, change status, reject with a reason and reopen resolved requests.
- View request timelines, SLA due time and customer feedback.

### Technician workspace
- View assigned work and requester/location details.
- Start a task and add work notes visible to the requester.
- Mark a task resolved only after it has been started.
- Status updates are restricted to the technician assigned to that request.

### AI and safety
- `POST /api/ai/help`: guided troubleshooting, emergency phrase detection and live status lookup against the signed-in user's permitted records.
- `POST /api/ai/triage`: category and priority suggestions. A configured AI provider can improve the suggestion; deterministic rules remain as a fallback.
- AI responses are guidance only. Safety-critical wording is handled by hard-coded emergency rules. Users must not be instructed to work on live electrical wiring, gas fittings, lifts or specialist equipment.
- AI API credentials are server-only and must never be placed in `client/.env` or browser code.

## Technology
- React + Vite, React Router, Axios
- Node.js + Express
- MongoDB Atlas + Mongoose
- JWT + bcryptjs
- Optional OpenAI-compatible chat-completions provider for AI Help and triage

## Local setup

### Backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and configure `MONGODB_URI`, `JWT_SECRET` (32+ random characters), `CLIENT_URL`, and bootstrap admin/technician credentials. The supplied local `.env` retains the existing cluster/database settings and has the MongoDB URI password set to `aaaa` as requested. **The MongoDB Atlas database user's password must also be changed to exactly the same value or the database connection will fail.** `aaaa` is weak and should only be used for a temporary local demo; use a strong unique password for any shared or deployed environment.

Optional AI settings:

```env
AI_API_KEY=your_private_server_side_key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

Without an AI API key, FixIt Help continues to provide built-in safe troubleshooting and ticket-status lookup, and triage uses keyword-based suggestions. Add a valid provider key to enable model-generated responses and richer classification. Keep it private.

Start the API:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

### Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Important API routes

| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register` | Public user registration |
| POST | `/api/auth/login` | Public |
| POST | `/api/complaints` | User |
| GET | `/api/complaints/my-complaints` | User |
| PATCH | `/api/complaints/:id/cancel` | Request owner |
| POST | `/api/complaints/:id/rating` | Request owner, after resolution |
| POST | `/api/ai/help` | Authenticated roles |
| POST | `/api/ai/triage` | Authenticated roles |
| GET | `/api/admin/overview` | Admin |
| GET | `/api/admin/complaints` | Admin |
| GET | `/api/admin/users` | Admin |
| GET | `/api/admin/users/:id/complaints` | Admin |
| GET/POST | `/api/admin/technicians` | Admin |
| PATCH | `/api/admin/accounts/:id/deactivate` | Admin |
| PATCH | `/api/admin/accounts/:id/reactivate` | Admin |
| PUT | `/api/admin/complaints/:id/assign` | Admin |
| PATCH | `/api/admin/complaints/:id/status` | Admin |
| PATCH | `/api/admin/complaints/:id` | Admin |
| GET | `/api/technician/assigned` | Technician |
| PUT | `/api/technician/update/:id` | Assigned technician |

## Current implementation boundaries

The core role-based workflow, request timeline, ticket IDs, account deactivation, technician assignment, ratings, AI Help, AI triage and basic priority-based SLA due dates are implemented in this source. The following commercial extensions still need external configuration or a separate implementation pass: image/video upload storage (Cloudinary/S3), email/SMS/WhatsApp notifications, QR-code asset/room registry, real-time Socket.io updates, configurable organization profiles/multi-tenancy, full comment inbox UI, downloadable PDF/Excel reports, and predictive/image-vision maintenance. Do not represent these as live until configured and tested.

## Security and deployment checklist

- Never commit `server/.env`; it is excluded by `.gitignore`.
- Replace the demo MongoDB password and bootstrap passwords with strong unique credentials before sharing or deploying.
- Use a unique 32+ character JWT secret and HTTPS.
- Configure CORS to the exact frontend origin.
- Set `VITE_API_URL` to the deployed API base URL ending in `/api`.
- Test all roles using separate accounts. Deactivated accounts are blocked from authentication.
- Back up MongoDB and configure monitoring/rate limiting before production.
