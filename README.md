# FixIt — Smart Complaint & Maintenance Management System

 

> **Report it. Track it. Fix it.**  

> A MERN-stack application for managing maintenance requests through a structured workflow connecting users, administrators and technicians.

 

[![MERN](https://img.shields.io/badge/Stack-MERN-16a34a?style=for-the-badge)](#technology-stack)

[![React](https://img.shields.io/badge/Frontend-React-149eca?style=for-the-badge&logo=react)](#technology-stack)

[![Node.js](https://img.shields.io/badge/Backend-Node.js-43853d?style=for-the-badge&logo=nodedotjs)](#technology-stack)

[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47a248?style=for-the-badge&logo=mongodb)](#technology-stack)

 

FixIt brings maintenance reporting and repair coordination into one application. Users can submit and follow complaints, administrators can review and assign work, and technicians can manage their assigned requests.

 

## Contents

- [Why FixIt?](#why-fixit)

- [Features](#features)

- [Workflows](#workflows)

- [Technology Stack](#technology-stack)

- [Architecture](#architecture)

- [Project Structure](#project-structure)

- [Installation](#installation)

- [Environment Variables](#environment-variables)

- [Run the Application](#run-the-application)

- [API Overview](#api-overview)

- [Data Model Overview](#data-model-overview)

- [Security](#security)

- [Testing](#testing)

- [Screenshots and Demo](#screenshots-and-demo)

- [Code0 Development Experience](#code0-development-experience)

- [Limitations and Future Work](#limitations-and-future-work)

- [Author](#author)

 

## Why FixIt?

 

Maintenance issues are often reported through calls, messages or informal conversations. This can make it difficult to track whether a request was received, who is responsible for it and when it was resolved.

 

FixIt provides a central workflow to:

- Record maintenance requests with relevant details.

- Give users visibility into complaint progress.

- Help administrators coordinate technicians.

- Help technicians manage assigned work.

- Keep complaint information in a central database.

 

## Features

 

### User

- Register and sign in.

- Submit maintenance complaints with details such as title, description, category and location.

- View submitted complaints and their status.

- Track request progress.

- Rate a resolved service request where the rating workflow is enabled.

 

### Administrator

- Dedicated administrator dashboard.

- Review and manage complaints.

- Assign work to technicians.

- Update complaint status and coordinate request handling.

- View complaint and technician information.

 

### Technician

- Dedicated technician dashboard.

- View work assigned to the signed-in technician.

- Update complaint progress.

- Add repair notes and completion information where supported.

 

### Help and assistance

- A help/AI assistance area is included for common maintenance questions and complaint-related guidance.

- AI responses depend on the provider and environment configuration.

 

### Application foundation

- React single-page frontend.

- Express REST API.

- MongoDB persistence through Mongoose.

- JWT-based authentication.

- Password hashing with bcryptjs.

- Protected and role-aware operations.

 

> Verify each workflow in the running application before describing it as production-ready.

 

## Workflows

 

**User:** Register/sign in → create complaint → view it in the dashboard → track progress → rate after resolution if enabled.

 

**Administrator:** Sign in → review incoming complaints → assign a technician → manage status → monitor resolution.

 

**Technician:** Sign in → view assigned work → update progress → add repair notes → complete the task.

 

## Technology Stack

 

| Layer | Technology | Purpose |

|---|---|---|

| Frontend | React | User interface |

| Build tooling | Vite | Development and build |

| Routing | React Router | Client-side navigation |

| HTTP | Axios | API communication |

| Backend | Node.js | JavaScript runtime |

| API framework | Express.js | REST API |

| Database | MongoDB | Persistent storage |

| ODM | Mongoose | Schemas and database operations |

| Authentication | JWT | Authenticated requests |

| Password security | bcryptjs | Password hashing |

| Configuration | dotenv | Environment variables |

 

## Architecture

 

The React client communicates with the Express API over HTTP. The API validates requests, applies authentication and role checks, interacts with MongoDB through Mongoose, and returns JSON responses.

 

```text

┌──────────────────────────────────────────────┐

│                React Frontend                │

│ User Dashboard | Admin | Technician | Help   │

│              React Router + Axios            │

└───────────────────────┬──────────────────────┘

                        │ HTTP / JSON

                        ▼

┌──────────────────────────────────────────────┐

│              Node.js + Express API            │

│ Routes → Authentication → Role Checks         │

│               Application Logic               │

└───────────────────────┬──────────────────────┘

                        │ Mongoose

                        ▼

┌──────────────────────────────────────────────┐

│                    MongoDB                    │

│               Users / Complaints               │

└──────────────────────────────────────────────┘

```

 

- **Frontend:** renders pages, manages navigation and calls backend endpoints.

- **Backend:** exposes API routes, validates requests and coordinates application logic.

- **Authentication middleware:** verifies JWT-protected requests.

- **Role checks:** restrict role-specific operations.

- **Models:** define and manage MongoDB documents.

 

## Project Structure

 

High-level structure based on the project layout; consult the repository for the exact current file list.

 

```text

Fixit/

├── client/

│   ├── src/

│   │   ├── components/

│   │   ├── pages/

│   │   ├── services/

│   │   └── ...

│   └── package.json

├── server/

│   ├── config/

│   │   └── db.js

│   ├── middleware/

│   │   └── authMiddleware.js

│   ├── models/

│   │   ├── User.js

│   │   └── Complaint.js

│   ├── routes/

│   │   ├── authRoutes.js

│   │   ├── complaintRoutes.js

│   │   ├── adminRoutes.js

│   │   ├── technicianRoutes.js

│   │   └── ...

│   ├── server.js

│   └── package.json

├── .gitignore

└── README.md

```

 

## Installation

 

### Prerequisites

- Node.js and npm.

- MongoDB Atlas account or local MongoDB.

- Git.

- Visual Studio Code or another code editor.

 

### 1. Clone the repository

 

```bash

git clone https://github.com/AdityaGawande1/Fixtit.git

cd Fixtit

```

 

### 2. Install backend dependencies

 

```bash

cd server

npm install

```

 

### 3. Install frontend dependencies

 

Open a second terminal from the project root:

 

```bash

cd client

npm install

```

 

Follow the committed lockfile and package scripts if the project uses a different package manager or command.

 

## Environment Variables

 

Create `server/.env` and configure the values required by the backend. Example:

 

```env

PORT=5000

MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>

JWT_SECRET=replace_with_a_long_random_secret

CLIENT_URL=http://localhost:5173

 

# Optional bootstrap values, only if supported by the server:

ADMIN_NAME=FixIt Administrator

ADMIN_EMAIL=admin@example.com

ADMIN_PASSWORD=replace_with_a_strong_password

TECHNICIAN_NAME=FixIt Technician

TECHNICIAN_EMAIL=technician@example.com

TECHNICIAN_PASSWORD=replace_with_a_strong_password

```

 

- Replace all placeholders with your own values.

- Use a strong, unique JWT secret.

- Ensure the MongoDB user has the required database permissions.

- Never commit `.env`, passwords, database URIs or API keys.

- Bootstrap variables are optional and only work if implemented by the server.

- If AI assistance requires a provider key, use the exact variable name expected by the source code; do not guess it.

 

## Run the Application

 

Run backend and frontend in separate terminals.

 

**Terminal 1 — Backend**

 

```bash

cd server

npm run dev

```

 

If no `dev` script exists, inspect `server/package.json` and use its configured script (for example `npm start`).

 

**Terminal 2 — Frontend**

 

```bash

cd client

npm run dev

```

 

Open the local URL printed by Vite. The example configuration expects `http://localhost:5173` and backend port `5000`; ensure the frontend API URL and backend CORS origin match.

 

**Build the frontend**

 

```bash

cd client

npm run build

```

 

Use each `package.json` as the source of truth for available scripts.

 

## API Overview

 

The backend is organised into REST-style route groups:

 

| API area | Responsibility |

|---|---|

| `/api/auth` | Registration, login and authentication |

| `/api/complaints` | Complaint operations |

| `/api/admin` | Administrator operations and complaint management |

| `/api/technician` | Technician assigned-work operations |

 

An endpoint examined during development:

 

```http

PUT /api/technician/update/:id

```

 

It is used in the technician complaint-update workflow. The route implementation determines its exact request body, response and access rules.

 

> For the complete and authoritative endpoint list, inspect the route files under `server/routes/`. This README intentionally does not invent methods or request schemas.

 

## Data Model Overview

 

**User:** stores account identity and role information used by authentication and role-based workflows. Passwords should be stored as hashes, not plain text.

 

**Complaint:** represents a maintenance request. The application uses complaint details, category, location, priority, status, submitter and assigned-technician references. Workflow-related fields may include repair notes, status history, start/completion timestamps and rating information.

 

The Mongoose schema files are the authoritative source for exact field names, validation and defaults.

 

## Security

 

- JWT authentication for protected API routes.

- Password hashing with bcryptjs.

- Middleware for authenticated requests.

- Role checks for administrator and technician operations.

- Environment variables for sensitive configuration.

- CORS configuration for the frontend origin.

 

For production, consider rate limiting, security headers, input sanitisation, robust validation, centralised logging, monitoring and deployment-appropriate token storage.

 

## Testing

 

Critical workflows to test manually or through automated tests:

 

| Area | Test | Expected result |

|---|---|---|

| Authentication | Register valid details | Account is created |

| Authentication | Login with valid credentials | Authenticated response |

| Authentication | Incorrect password | Request is rejected |

| Authorisation | Protected request without token | Access denied |

| Complaints | Submit valid complaint | Complaint is saved |

| Validation | Submit incomplete details | Validation error |

| User | View own complaints | Permitted records returned |

| Admin | Review complaints | Admin can view permitted records |

| Assignment | Assign technician | Assignment is updated |

| Technician | View assigned work | Assigned records returned |

| Technician | Update complaint | Status/progress is updated |

| Resolution | Complete complaint | Completion information recorded where implemented |

| Rating | Rate eligible resolved complaint | Rating saved according to business rules |

 

### Pre-submission checklist

 

- [ ] Backend starts without errors.

- [ ] MongoDB connection succeeds.

- [ ] Frontend loads.

- [ ] Registration and login work.

- [ ] User can submit and view a complaint.

- [ ] Admin can review and assign work.

- [ ] Technician can view and update assigned work.

- [ ] Invalid requests return understandable errors.

- [ ] No secrets or `.env` files are committed.

- [ ] Setup instructions work from a fresh clone.

 

Only mark tests as passed after observing the expected result. Record unverified behaviour as not tested.

 

## Screenshots and Demo

 

Add genuine screenshots of the running application to the repository. Suggested structure:

 

```text

docs/

└── screenshots/

    ├── landing-page.png

    ├── login-page.png

    ├── user-dashboard.png

    ├── create-complaint.png

    ├── admin-dashboard.png

    └── technician-dashboard.png

```

 

After adding and pushing those files, include them using the actual repository paths, for example:

 

```markdown

![FixIt landing page](docs/screenshots/landing-page.png)

![User dashboard](docs/screenshots/user-dashboard.png)

![Admin dashboard](docs/screenshots/admin-dashboard.png)

![Technician dashboard](docs/screenshots/technician-dashboard.png)

```

 

**Live Demo:** Not currently provided. Add a URL only after deployment and verification.

 

**Demo Video:** Add a public video link if you record and upload a demonstration.

 

## Code0 Development Experience

 

Code0, the VS Code extension specified for this assessment, was used as an AI-assisted development companion. It helped explore the codebase, understand relationships between frontend and backend components, trace workflows and investigate potential issues.

 

AI suggestions were treated as investigation aids, not as proof. Source files and observed application behaviour remained the basis for verification.

 

### 1. Repository architecture and codebase understanding

- **Task:** Understand the project structure, architecture, models, API route groups and role-based workflows.

- **Code0 contribution:** Analysed the repository and explained the relationship between frontend pages, backend routes, models and middleware.

- **Independent verification:** Compared the explanation with the actual project folders and relevant source files.

- **Outcome:** Created a clearer map of the application and where features were implemented.

 

### 2. Technician workflow investigation

- **Task:** Trace how a technician receives assigned work and updates a complaint.

- **Code0 contribution:** Helped follow the flow from the React technician dashboard through the Axios service to the Express route, authentication middleware and complaint model.

- **Independent verification:** Inspected the referenced component, API service, route and middleware.

- **Outcome:** Improved understanding of the end-to-end workflow and the responsibilities of each layer.

 

### 3. Complaint rating and reopening behaviour

- **Task:** Investigate whether reopening a resolved and rated complaint clears its rating.

- **Code0 contribution:** Located the relevant rating fields, rating endpoint and administrator status-update logic for review.

- **Independent verification:** Compared the model and route logic to identify which fields the rating and reopen operations modify.

- **Outcome:** Highlighted a possible business-rule issue for further validation. This was a FixIt investigation, not a confirmed Code0 defect.

 

### 4. API and role-based access investigation

- **Task:** Understand how authenticated users, administrators and technicians interact with protected API operations.

- **Code0 contribution:** Helped locate route modules, JWT middleware, role checks and assignment-related query logic.

- **Independent verification:** Reviewed the middleware and relevant route handlers to understand access conditions.

- **Outcome:** Improved understanding of backend access control and helped focus manual checks on role-specific operations.

 

### 5. Development debugging and implementation understanding

- **Task:** Investigate setup and runtime issues encountered during development.

- **Code0 contribution:** Assisted with targeted questions about project configuration, route/component references, API flow and runtime behaviour.

- **Independent verification:** Compared suggestions with terminal output, application responses and source files.

- **Outcome:** Used Code0 as a codebase exploration and debugging aid while retaining responsibility for validation.

 

### Reflection

 

Code0 was particularly useful for navigating a multi-folder codebase and tracing behaviour across frontend, API, middleware and database layers. It reduced the time needed to locate related files and form an investigation plan. Reviewing source code and observing application behaviour remained essential; an AI explanation alone was not treated as proof that a feature worked correctly.

 

## Limitations and Future Work

 

The following are areas for further verification and improvement, not confirmed defects unless reproduced:

 

- Add automated unit and API integration tests for critical workflows.

- Add pagination and advanced filtering for larger complaint lists where needed.

- Strengthen rate limiting, security headers and production logging.

- Improve monitoring and error reporting for database and external AI-provider failures.

- Verify rating behaviour when a resolved complaint is reopened.

- Review status-transition rules for consistency across admin and technician actions.

- Add deployment configuration and a verified live demonstration.

- Expand accessibility, responsive-layout and cross-browser testing.

 

## Author

 

**Aditya Gawande**

 

- GitHub: [@AdityaGawande1](https://github.com/AdityaGawande1)

- Repository: [FixIt](https://github.com/AdityaGawande1/Fixtit)

- Email: adityagawande050@gmail.com

 

## License

 

No license has been specified yet. If you intend others to reuse, modify or distribute this project, add an appropriate `LICENSE` file and update this section.

 

---

 

<p align="center">

  <strong>FixIt — Report it. Track it. Fix it.</strong><br/>

  Built to make maintenance management more organised and transparent.

</p>
