# Client Workspace

An independent software demonstration project exploring a centralised client and administration workspace for managing business relationships, onboarding, projects and support.

**Project status:** Foundation established - active development.

## Overview

Client Workspace is a portfolio-grade demonstration application inspired by the operational needs of a technology services business.

The proposed application will provide two role-based experiences within a single application:

- **Client Portal:** A space for clients to view onboarding progress, monitor projects and manage support requests.
- **Administration Portal:** A workspace for administrators to manage client accounts, onboarding activities, projects and support requests.

This project is being developed independently for educational and professional portfolio purposes. It is not an official Macmotech product, and no affiliation, partnership or endorsement by Macmotech is implied.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| Routing | React Router |
| Styling | CSS |
| Backend and Database | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Database Security | Row Level Security (RLS) |
| Version Control | Git and GitHub |
| Planned Deployment | Vercel |
| Testing | Vitest, React Testing Library and Playwright |
| Code Quality | ESLint |

## Planned Application Scope

### Client Portal

- Secure authentication.
- Client dashboard.
- Business profile.
- Onboarding progress and task visibility.
- Project overview and project details.
- Support ticket creation and tracking.
- Client-visible support conversations.

### Administration Portal

- Administrative dashboard.
- Client and user management.
- Onboarding and task management.
- Project management.
- Support ticket management.
- Private administrative notes.
- Administrative activity records.

## Engineering Priorities

The project prioritises:

- Role-based access control.
- Database-level security and tenant isolation.
- Secure authentication and account management.
- Maintainable, modular application architecture.
- Responsive and accessible user interfaces.
- Input validation and error handling.
- Automated and manual testing.
- Version-controlled development and documentation.

## Getting Started

### Prerequisites

Install the following:

- Node.js (LTS recommended).
- npm.
- Git.
- Visual Studio Code or another code editor.

### Installation

Clone the repository:

```bash
git clone https://github.com/ALPHAR03/macmotech-client-workspace.git
```

Navigate into the project:

```bash
cd macmotech-client-workspace
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Available Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the application |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Repository Structure

```text
src/
|-- app/
|   |-- layouts/
|   |-- providers/
|   `-- routes/
|-- components/
|   |-- feedback/
|   |-- forms/
|   |-- navigation/
|   `-- ui/
|-- features/
|   |-- authentication/
|   |-- clients/
|   |-- dashboard/
|   |-- users/
|   |-- onboarding/
|   |-- projects/
|   |-- support/
|   `-- activity/
|-- hooks/
|-- services/
|-- styles/
|-- types/
`-- utils/

supabase/
|-- migrations/
`-- tests/

tests/
`-- e2e/
```

The repository structure reflects the intended architecture. Some directories and features are reserved for future implementation.

## Security

Security is a core engineering consideration.

Planned safeguards include:

- Supabase Row Level Security policies on exposed application tables.
- Server-side handling of privileged operations.
- Restricted administrative access.
- Separation of client-visible messages and private administrative notes.
- Environment variables for configuration and secrets.
- No service-role credentials exposed in frontend code.

## Development Status

The initial application foundation has been established.

Current implementation includes:

- React and TypeScript project setup.
- Vite development environment.
- React Router configuration.
- Global design tokens.
- Initial application landing screen.
- Git repository and feature branch workflow.

Authentication, database integration, application portals and automated tests remain future implementation milestones.

## Licence and Attribution

This is an independent demonstration project developed for learning and professional portfolio purposes.

Macmotech is referenced solely as inspiration for the demonstration. Its name and identity remain the property of their respective owners.

No official affiliation or endorsement is claimed.