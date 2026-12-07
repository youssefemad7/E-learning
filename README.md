# E-Learning Platform

A full-stack online learning platform built with React, NestJS, TypeScript, and MongoDB. Students can discover courses, enroll in free courses or use a demonstrative payment flow for paid courses, study lessons, and track learning progress. Instructors can create and manage courses and lessons, while administrators manage users, categories, and course reviews.

> **Project status:** Backend feature modules are implemented and their main API flows have been manually tested through Postman. Frontend integration includes authentication, course discovery, student learning and progress tracking, instructor course/curriculum management, checkout initiation, payment history, and admin user/category/course-review screens. The frontend production build and lint checks have passed. Phase 1 frontend integration is complete. The next development step is Phase 2: implement the Admin Overview backend first, verify it through Postman, then integrate its frontend page. Remaining later phases cover course discovery improvements, payment-provider verification, browser/regression testing, and final documentation. Paymob's successful external checkout and callback flow has not yet been verified end to end. Paymob's successful external checkout and callback flow has not yet been verified end to end. The Home page uses live course/category data; decorative dashboard illustrations are illustrative rather than live records.

## Contents

- Overview
- Current Implementation Status
- Product Rules and Technical Decisions
- Technology Stack
- Project Structure
- Getting Started
- Environment Variables
- Backend API Overview
- Testing Status
- Development Roadmap
- Available Scripts

## Overview

The repository contains two separate applications:

- **Frontend:** React single-page application built with Vite and TypeScript.
- **Backend:** REST API built with NestJS and TypeScript, using MongoDB through Mongoose.

The backend is organized into feature modules. Authentication, role-based authorization, ownership checks, enrollment rules, lesson access, payment verification logic, and learning progress are handled by the backend.

The intended product is a registered-user platform. Public guest course browsing is not part of the current product scope.

## Current Implementation Status

### Backend

The following backend feature modules have been implemented:

| Module | Implementation |
| --- | --- |
| Authentication | Student/instructor registration, login, JWT access tokens, refresh-token rotation, logout, and refresh-token storage as a bcrypt hash |
| Users | User persistence and admin-only user listing endpoints |
| Categories | Category CRUD, unique slugs, parent/child hierarchy, tree retrieval, and deletion checks for related courses/subcategories |
| Courses | Course CRUD, unique slugs, pagination/filtering, instructor ownership, and submission/review/approve/reject/publish/unpublish workflow |
| Lessons | Lesson CRUD, section grouping/renaming, lesson and section ordering, ownership checks, and access control |
| Enrollments | Free-course enrollment, enrollment after verified successful payment, enrollment lookup, and cancellation |
| Payments | Payment records, Paymob intention/checkout integration boundary, callback validation, HMAC verification, payment status handling, expiration, idempotent processing, and enrollment after verified success |
| Learning Progress | Updating lesson completion, retrieving progress for one course, and retrieving progress across a student's active courses |

**Backend verification:** Backend build and application startup have been verified. Feature APIs have been exercised manually through Postman, including authentication, authorization, validation, ownership, and common error cases. See Testing Status for known limitations.

### Frontend

- React application with routing and reusable page/component structure.
- Login and registration are connected to the backend.
- Authentication uses React Query, an in-memory access token, an HTTP-only refresh-token cookie, automatic refresh handling, and logout.
- React Query is configured at the application root.
- Feature API services and React Query hooks are implemented for Authentication, Categories, Courses, Lessons, Enrollments, Payments, Learning Progress, and Users.
- Home course cards and Course discovery use live course/category APIs. Search, category, level, and client-side page state are reflected in URL query parameters. The listing currently loads up to 50 courses per API request; pagination/search are limited to that returned set until backend search/count metadata is added.
- Course details and curriculum use live API data. Students can enroll in free courses or continue to checkout for paid courses.
- The student learning page loads lesson data and course progress, supports lesson navigation, and toggles lessons between complete and incomplete with persisted updates.
- My Learning lists active enrollments and fetches progress for each enrolled course through React Query `useQueries()` (one course-progress query per course). It includes progress bars, lesson completion counts, loading/error/empty states, and Continue Learning links.
- The instructor workspace supports course creation/editing/deletion, submit-for-review/unpublish actions, lesson creation/editing/deletion, section renaming, and section/lesson reordering.
- Admin screens include a read-only user directory, category CRUD, and a course review queue with approve/publish and reject-with-reason actions. User role changes, account suspension, and deletion are not available because the backend currently exposes only GET /user.
- Checkout starts a backend payment and redirects to the returned Paymob hosted checkout URL. The frontend does not collect or store card details.
- Payment History is implemented using the existing payment APIs.
- Role-protected routes and responsive role-specific navigation are in place. The static editorial Blog and BlogDetail UI are presentation-only pages; they do not call a Blog API or persist content. Legacy Search/CoursesPage, calendar, meeting, and membership prototypes remain archived under `frontend/src/not-used`; their old routes redirect to the course catalog. The Home page's feature copy describes implemented course, curriculum, and progress workflows rather than unsupported live-class, quiz, attendance, or analytics features.
- The consolidated Admin Overview/Dashboard is not implemented yet; it is the next planned feature in Phase 2.

## Product Rules and Technical Decisions

These decisions are intentional and should be preserved during future development:

1. **Registered-user platform:** The current product does not include public guest course browsing. Frontend routes and backend endpoints must follow the authentication policy.
2. **Roles:** The application uses student, instructor, and admin. Public registration must never allow a user to create an administrator account.
3. **Instructor permissions:** Instructors can create and manage their own courses and lessons. They can submit courses for administrative review.
4. **Course review:** Administrators approve or reject submitted courses. Actual instructor changes to a published course's details or curriculum send it back to PENDING_REVIEW. Administrative changes and no-op curriculum updates should not trigger an unnecessary review transition.
5. **Lesson access:** Full lesson access is controlled by the backend. Course ownership, administrator access, preview eligibility, and active enrollment determine access.
6. **Payment integration scope:** Paymob is a demonstrative/test integration for this learning project. The repository does not claim a fully onboarded live merchant account or production payment processing.
7. **Payment verification:** A payment must be verified through the gateway callback/HMAC flow before it is treated as successful and before enrollment is granted. The frontend must never decide that a payment succeeded by sending its own status.
8. **Payment expiration:** A payment intention has a 30-minute validity window and can transition to EXPIRED.
9. **Late verified callbacks:** A verified successful gateway callback can still be processed after the local payment expiration time. A verified payment must not be discarded solely because the local expiration job ran first.
10. **Course unpublished during checkout:** If a student initiated payment while the course was available, a later verified successful payment should still grant the corresponding enrollment even if the course was unpublished in the meantime.
11. **Idempotency:** Repeated payment callbacks or retries must not create duplicate successful payment processing or duplicate enrollments.
12. **Refresh-token security:** The refresh token is stored in an HTTP-only cookie and is not returned as a JSON response field. The database stores a bcrypt hash of the refresh token.
13. **Testing scope:** Manual Postman API testing is the current backend verification approach. Automated unit and backend E2E tests are deferred and will be reconsidered during the final project review. This is a deliberate scope choice for this individual learning project, not a claim that manual testing replaces automated testing in team or production systems.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 7 |
| Styling and UI | Tailwind CSS 4, shadcn/ui, Radix UI, Flowbite |
| Routing and data | React Router 7, TanStack React Query 5 |
| HTTP client | Axios |
| Backend | NestJS 11, TypeScript |
| Database | MongoDB, Mongoose 9 |
| Authentication | Passport, JWT, bcrypt, HTTP-only refresh-token cookie |
| Validation | class-validator, class-transformer |
| Payment gateway | Paymob demonstrative/test integration |

## Project Structure

    E-learning/
    ├── backend/
    │   ├── src/
    │   │   ├── auth/
    │   │   ├── users/
    │   │   ├── categories/
    │   │   ├── courses/
    │   │   ├── lessons/
    │   │   ├── enrollments/
    │   │   ├── payments/
    │   │   ├── progress/
    │   │   ├── app.module.ts
    │   │   └── main.ts
    │   └── test/
    ├── frontend/
    │   └── src/
    │       ├── Component/
    │       ├── features/
    │       ├── Pages/       # Active routed pages, including the static Blog UI
    │       ├── not-used/    # Archived prototypes and pages without backend support
    │       ├── services/
    │       ├── App.tsx
    │       └── main.tsx
    └── README.md

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- Paymob test configuration only if exercising the external Paymob integration

### 1. Clone the repository

    git clone https://github.com/youssefemad7/E-learning.git
    cd E-learning

### 2. Configure and run the backend

    cd backend
    npm install
    npm run start:dev

Create a .env file in the backend directory and provide the variables listed in Environment Variables.

### 3. Configure and run the frontend

Open a second terminal:

    cd frontend
    npm install
    npm run dev

Create a .env file in the frontend directory and set VITE_API_URL to the backend API base URL. Vite will print the local development URL in the terminal.

## Environment Variables

### Backend — backend/.env

| Variable | Purpose |
| --- | --- |
| PORT | Port used by the NestJS server |
| MONGO_URI | MongoDB connection string |
| FRONTEND_URL | Frontend origin allowed by CORS |
| JWT_SECRET | Secret used to sign access tokens |
| JWT_EXPIRES_IN | Access-token lifetime (for example, 15m) |
| JWT_REFRESH_SECRET | Separate secret used to sign refresh tokens |
| JWT_REFRESH_EXPIRES_IN | Refresh-token lifetime (for example, 7d) |
| Paymob configuration | Test credentials and callback/HMAC configuration required by the payment service |

Use strong, private secrets in local and production environments. Do not commit either .env file or real credentials to the repository. Check the backend configuration and payment service for the exact Paymob variable names required by the current implementation.

### Frontend — frontend/.env

| Variable | Purpose |
| --- | --- |
| VITE_API_URL | Backend API base URL |

## Backend API Overview

| Route group | Purpose |
| --- | --- |
| /auth | Register, login, refresh session, and logout |
| /user | Admin-only user listing |
| /categories | Retrieve categories/tree; admin category management |
| /courses | Course listing/details, instructor course management, and admin review workflow |
| /lessons | Lesson retrieval, creation, editing, deletion, section management, and ordering |
| /enrollments | Student enrollment, enrolled-course listing, enrollment checks, and cancellation |
| /payments | Start payment, retrieve a student's payments, and receive the Paymob callback |
| /progress | Update lesson completion and retrieve course/student learning progress |

Protected operations enforce authentication, roles, and resource ownership. Exact request/response contracts and route permissions are defined in the DTOs and controllers under backend/src/.

## Testing Status

### Completed

- Backend build and startup checks.
- Manual Postman API testing for Authentication, Users, Categories, Courses, Lessons, Enrollments, Payments, and Learning Progress.
- Authentication checks included registration, login, protected requests, refresh, logout, and refresh rejection after logout.
- API checks covered successful responses, validation failures, authorization, ownership, invalid identifiers, and not-found cases where applicable.
- Frontend production build and TypeScript verification (`npm run build`).
- Frontend lint verification (`npm run lint`).

### Deferred / Not yet completed

- Systematic browser testing of the integrated screens, responsive layouts, and route protection.
- Full browser-based user journeys across student, instructor, and administrator roles.
- A successful end-to-end Paymob checkout and real provider callback verification. The frontend redirects to the hosted checkout URL returned by the backend, but the external provider flow still needs a successful test. A backend-controlled mock payment adapter may be added if the provider remains unavailable.
- Feature-level automated backend unit tests (.spec.ts) and backend E2E tests (.e2e-spec.ts) remain deferred.

### Known items to recheck

- A Categories circular-parent Postman scenario returned a 404 where rejection of the circular relationship was expected; verify the exact test data and behavior during final backend regression.
- The Courses invalid-category-ID Postman scenario was not conclusively verified.
- Paymob checkout attempts returned a provider/API error during manual testing, leaving temporary pending payment records that subsequently expired. Do not treat this as a verified successful gateway flow.

Manual Postman testing is useful API verification, but it does not automatically cover browser behavior, all integration combinations, or regressions after future code changes.

## Development Roadmap

The backend's main feature modules are implemented and have been manually exercised through Postman. Phase 1 — frontend integration audit, confirmed integration gaps, and Instructor Workspace final polish — is complete. The frontend build and lint checks have passed. The next step is Phase 2: build and verify the Admin Overview backend, then connect the Admin Overview frontend. Later phases cover course discovery, payment verification, browser journeys, regression, and release readiness.

> **Working rules**
> - Preserve the existing UI and make focused changes. Do not replace complete pages or redesign existing flows without reviewing the impact first.
> - The Blog remains static presentation UI for this project phase. Do not add Blog API or backend integration unless the project scope is explicitly changed.
> - Continue using manual Postman regression checks for backend APIs. Automated unit and E2E tests are deferred for now and can be reconsidered during final review.
> - Implement and verify one roadmap item at a time. Update the status here before moving to the next item.
> - The user will implement the Phase 2 code locally and review each step collaboratively; do not make Phase 2 implementation commits or code changes directly on GitHub unless explicitly requested.
> - Do not add optional features or infrastructure that are not needed to complete the agreed MVP.
> - A backend helper/internal service method does not automatically require a frontend API service or hook. Only client-accessible API operations and genuine user workflows need frontend integration.

### Phase 1 — Frontend integration (Completed)

<badge>Completed</badge>

1. **Frontend services, React Query hooks, and UI audit — Completed**
   - Reviewed the main frontend integration across Authentication, Categories, Courses, Lessons, Enrollments, Payments, Learning Progress, and Users.
   - Connected the relevant public backend APIs to frontend services, React Query hooks, and the active user interfaces.
   - Reviewed query usage, mutation cache updates, and the main loading/error/empty states.
   - Kept backend-internal helpers separate from browser-facing API operations.
   - Kept My Learning progress on the working per-course `useQueries()` implementation.

2. **Implement only confirmed integration gaps — Completed**
   - Completed the confirmed UI/API gaps without expanding the MVP scope or adding duplicate screens.
   - Added the required enrollment cancellation behavior for free courses only; paid-course cancellation remains unavailable because refunds are not part of the current product scope.
   - Integrated payment history and payment details.
   - Connected the required lesson/section curriculum actions and their React Query cache updates.

3. **Instructor Workspace final polish — Completed**
   - Integrated instructor course creation, editing, deletion, submission for review, and unpublishing.
   - Integrated lesson creation, editing, deletion, section renaming, and section/lesson ordering.
   - Connected instructor mutations to the relevant course and curriculum query updates.
   - Preserved the existing backend ownership and course-review workflow.

**Phase 1 exit status:** The three planned tasks are complete. No Phase 1 re-audit is planned. Any newly discovered regression should be handled in the relevant later verification phase rather than reopening completed integration work without evidence.



### Phase 2 — Admin Overview (Backend first, then Frontend)

**Goal:** Give administrators one reliable overview of the platform using real database data, without changing the existing Users, Categories, or Course Reviews workflows.

4. **Admin Overview backend**
   - Start with a read-only design review of the existing User, Course, Category, Enrollment, and Payment schemas, services, enums, and module wiring. Confirm the exact field names, status values, currency representation, and definition of an active enrollment before writing code.
   - Decide whether a small dedicated `AdminDashboardModule` is the cleanest fit. Keep it focused; do not move or duplicate existing business logic unnecessarily.
   - Design an admin-only endpoint, proposed as `GET /admin/dashboard/overview`, protected by the existing JWT and admin-role authorization conventions.
   - Define a stable response contract before implementation. Include users grouped by role; courses grouped by status; total categories; active enrollments; and successful payment totals in EGP. Include useful totals alongside grouped counts where they make the UI simpler.
   - Use MongoDB aggregation for grouped counts/sums where appropriate. Keep calculations in the backend and avoid fetching whole collections into memory.
   - Decide and document the behavior for empty collections and missing groups (prefer explicit zero values so the frontend can render consistently).
   - Treat successful payment totals carefully: confirm the stored amount unit and currency, and count only the intended successful payment records. Do not include pending, failed, or expired payments.
   - Keep recent activity out of the first version unless the existing data provides a simple, accurate, and useful source without introducing a broad audit-log feature.
   - Verify the endpoint with Postman before frontend work: no token returns 401; non-admin access is denied; admin access succeeds; response keys/types are stable; empty collections return sensible zero values; and aggregation results match known database records.

5. **Admin Overview frontend**
   - After the backend response and Postman checks are finalized, add a small API service for the overview endpoint and a React Query query hook with a clear query key.
   - Add a consolidated Admin Overview page that consumes only the real API response. Do not reuse illustrative dashboard numbers or infer metrics in the browser.
   - Present the agreed metrics clearly: user role counts, course status counts, category total, active enrollment total, and successful payment totals in EGP.
   - Add loading, error with retry, and empty/zero-data handling. Keep the page usable when some metric groups have zero records.
   - Add the page to the existing admin route and navigation without disturbing Admin Users, Categories, or Course Reviews.
   - Verify the page with an admin account and confirm that query refresh/invalidation behavior is appropriate for a read-only overview.
   - Keep this phase read-only. Do not add user role editing, account suspension, user deletion, charts requiring extra data, or unrelated admin management features.

### Phase 3 — Course discovery and payment verification

6. **Course discovery pagination and search**
   - Revisit this only after the audit and Admin Overview, unless the current 50-course limit blocks realistic testing.
   - Move search/filtering to the backend where appropriate and add reliable pagination metadata such as total count and total pages.
   - Support the intended combined search, category hierarchy, and level filters.
   - Keep filter and pagination state reflected in URL query parameters.
   - Avoid adding advanced discovery features that are not needed for the MVP.

7. **Payment flow verification**
   - Verify the backend payment lifecycle as far as the available Paymob test environment allows: create payment, receive checkout URL, process callback, validate HMAC and amount/currency, mark payment successful, and grant enrollment.
   - Recheck failed, expired, repeated, and late callbacks, idempotency, and duplicate-enrollment protection.
   - If Paymob remains unavailable, consider a backend-controlled mock provider for local verification. The mock must exercise the same trusted server-side payment state transition; never accept a client-side success flag.
   - Keep this as a demonstrative integration, not a production payment launch.

### Phase 4 — Full application verification and finalization

8. **Browser testing and role-based user journeys**
   - Test complete student flows: register/login, browse/filter courses, view details, enroll in a free course, proceed through paid checkout as far as the test provider allows, view My Learning, open lessons, update progress, and view payment history.
   - Test instructor flows: create/edit a course, manage curriculum, submit for review, and verify review-state behavior.
   - Test admin flows: view users, manage categories, review courses, and use the Admin Overview.
   - Verify protected routes, session restoration, token refresh, logout, navigation, responsive layouts, and direct URL access.
   - Check forms, validation messages, loading/error/empty states, and dead buttons/links.

9. **Backend regression and final quality checks**
   - Re-run relevant Postman regression cases after any backend changes, including the two known category/course validation cases.
   - Run the backend build after backend changes.
   - Re-run frontend build and lint after the final frontend changes.
   - Automated unit and E2E tests remain deferred unless the final review identifies a critical flow that justifies adding them.

10. **Documentation and release readiness**
    - Update this roadmap and implementation/testing status as each item is completed.
    - Verify environment-variable documentation and example files without committing secrets.
    - Review authorization, validation, error handling, and unintended data exposure.
    - Review the final Git diff and branch/PR state before merging future work. Do not merge or rewrite branches without explicit approval.
    - Record known limitations honestly; completion of this learning MVP does not imply production readiness.

### Optional features — only after the core MVP is stable

- Student profile and account settings.
- Course ratings and reviews.
- Course completion certificates.
- Notifications for enrollment, course review, and learning activity.
- Live classes, chat, recommendations, and other larger features are intentionally outside the current core scope.

## Available Scripts

Run commands from the relevant backend/ or frontend/ directory.

### Backend

| Command | Description |
| --- | --- |
| npm run start:dev | Start NestJS in watch mode |
| npm run build | Compile the backend |
| npm run test | Run Jest unit tests; feature-level test coverage is not implemented |
| npm run test:e2e | Run the configured Jest E2E command; feature-level E2E coverage is not implemented |
| npm run test:cov | Run tests with coverage |

### Frontend

| Command | Description |
| --- | --- |
| npm run dev | Start the Vite development server |
| npm run build | Type-check and build the frontend |
| npm run lint | Run ESLint |
| npm run preview | Preview the production build |

---

This project is a work in progress. Implemented backend modules, successful Postman checks, and passing frontend build/lint checks do not imply that every UI workflow has been fully browser-tested, that the external payment provider has been validated end to end, or that the application is production-ready.
