# E-Learning Platform

A full-stack online learning platform built with React, NestJS, TypeScript, and MongoDB. Students can discover courses, enroll in free courses or use a demonstrative payment flow for paid courses, study lessons, and track learning progress. Instructors can create and manage courses and lessons, while administrators manage users, categories, and course reviews.

> **Project status:** Backend feature modules and their main API flows have been manually tested through Postman. Frontend UI integration now includes responsive navigation, URL-backed course search/filters, API-backed Home/Courses screens, student course learning and reversible progress tracking, instructor course/curriculum management, checkout initiation, and admin user/category/course-review screens. The remaining phase is verification: frontend build/lint, browser testing, full user journeys, and Paymob end-to-end validation. The Home page uses live course/category data; decorative dashboard illustrations are explicitly illustrative rather than live records.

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
- Feature API services and React Query hooks are implemented for Authentication, Categories, Courses, Lessons, Enrollments, Payments, and Learning Progress.
- Home course cards and Course discovery use live course/category APIs. Search, category, level, and client-side page state are reflected in URL query parameters. The listing currently loads up to 50 courses per API request; pagination/search are limited to that returned set until backend search/count metadata is added.
- Course details and curriculum use live API data. Students can enroll in free courses or continue to checkout for paid courses.
- The student learning page loads lesson data and course progress, supports lesson navigation, and toggles lessons between complete and incomplete with persisted updates.
- The instructor workspace supports course creation/editing/deletion, submit-for-review/unpublish actions, lesson creation/editing/deletion, section renaming, and section/lesson reordering.
- Admin screens include a read-only user directory, category CRUD, and a course review queue with approve/publish and reject-with-reason actions. User role changes, account suspension, and deletion are not available because the backend currently exposes only GET /user.
- Checkout starts a backend payment and redirects to the returned Paymob hosted checkout URL. The frontend does not collect or store card details.
- Role-protected routes and responsive role-specific navigation are in place. The static editorial Blog and BlogDetail UI have been restored as presentation-only pages; they do not call a Blog API or persist content. Legacy Search/CoursesPage, calendar, meeting, and membership prototypes remain archived under `frontend/src/not-used`; their old routes redirect to the course catalog. The Home page's feature copy now describes implemented course, curriculum, and progress workflows rather than unsupported live-class, quiz, attendance, or analytics features.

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

### Deferred / Not yet completed

- Frontend production build and TypeScript verification (`npm run build`) have not yet been run after the UI integration changes.
- Frontend lint verification (`npm run lint`) has not yet been run after the UI integration changes.
- Systematic browser testing of the integrated screens, responsive layouts, and route protection.
- Full browser-based user journeys across student, instructor, and administrator roles.
- A successful end-to-end Paymob checkout and real provider callback verification. The frontend now redirects to the hosted checkout URL returned by the backend, but the external provider flow still needs a successful real test. A backend-controlled mock payment adapter may be added if the provider remains unavailable.
- User role editing, account suspension/deletion, and a consolidated Admin Overview. The current UI provides a read-only user directory, category CRUD, and course review; additional user-management actions require backend endpoints and data-model decisions.
- Feature-level automated backend unit tests (.spec.ts) and backend E2E tests (.e2e-spec.ts) remain deferred.

### Known items to recheck

- A Categories circular-parent Postman scenario returned a 404 where rejection of the circular relationship was expected; verify the exact test data and behavior during final backend regression.
- The Courses invalid-category-ID Postman scenario was not conclusively verified.
- Paymob checkout attempts returned a provider/API error during manual testing, leaving temporary pending payment records that subsequently expired. Do not treat this as a verified successful gateway flow.

Manual Postman testing is useful API verification, but it does not automatically cover browser behavior, all integration combinations, or regressions after future code changes.

## Development Roadmap

The backend's main feature modules have been implemented and manually exercised through Postman. The frontend integration is merged into `main` through PR #2. The Parent/child category filtering and My Learning page are now implemented. The next phase is to close the remaining product and integration gaps, then verify the application end to end.

> **Working rules**
> - Preserve the existing UI and make focused changes. Do not replace complete pages or redesign existing flows without reviewing the impact first.
> - The Blog remains static presentation UI for this project phase. Do not add Blog API or backend integration unless the project scope is explicitly changed.
> - Continue using manual Postman regression checks for backend APIs. Automated unit and E2E tests are deferred for now and can be reconsidered during final review.
> - Implement and verify one roadmap item at a time; update this section when its status changes.

### Phase 1 — Fix current student-facing gaps

1. **Parent/child category filtering** — Completed
   - Update course filtering so selecting a parent category includes courses assigned to that category and all of its descendants (children, grandchildren, and deeper levels).
   - Keep selecting a child category scoped to that child and its own descendants.
   - Verify the behavior with Postman using parent, child, grandchild, unrelated category, and no-category-filter cases.

2. **My Learning page** — Completed
   - Added a student-only page that combines active enrollments with aggregate course progress by course ID.
   - Added course cards with thumbnails, lesson completion counts, progress bars, and Continue Learning links.
   - Added loading, error/retry, and empty states, plus a protected route and student-only desktop/mobile navigation links.

   **Original scope:**
   - Add a student-facing page that lists the currently enrolled courses.
   - Reuse the existing enrollment and aggregate course-progress services/hooks.
   - Show progress, completed/total lessons, loading/error/empty states, and a clear Continue Learning action.
   - Add the protected route and a student-only navigation link. No new backend module should be necessary for this page.

3. **Complete the student experience**
   - Add a payment history screen using the existing payment history APIs/hooks.
   - Review enrollment cancellation and payment detail flows; implement only the UI actions that fit the existing backend rules.
   - Check navigation, empty/error states, and the transitions between course details, enrollment, checkout, My Learning, and lesson learning.

### Phase 2 — Complete role-based workspaces

4. **Admin Dashboard and management**
   - Add an Admin Overview page with accurate backend-derived statistics (users by role, courses by status, categories, enrollments, and successful payment totals where supported).
   - Add the backend aggregation endpoint(s) needed for those statistics; do not present hardcoded values as live metrics.
   - Extend user management only after defining safe backend authorization and account-status rules (for example, role changes and deactivate/reactivate).
   - Review course management and category hierarchy management while preserving the existing Admin Users, Categories, and Reviews pages.

5. **Instructor workspace improvements**
   - Review course editing and curriculum editing so instructors can update all intended fields, not only a subset.
   - Improve lesson editing, validation, review feedback visibility, and responsive curriculum management.
   - Verify that actual instructor changes to a published course or its curriculum correctly return it to the review workflow.
   - Check React Query cache invalidation and refresh behavior after every mutation.

### Phase 3 — Improve course discovery and integration quality

6. **Course discovery**
   - Move search and filtering to the backend where appropriate.
   - Add reliable pagination metadata (such as total count and total pages) so discovery is not limited to the first 50 returned courses.
   - Support combined search, category hierarchy, level, and other intended filters.
   - Keep relevant filter and pagination state reflected in URL query parameters.

7. **Frontend services/features audit**
   - Audit every API service and React Query hook against the active pages and user journeys.
   - Connect useful existing operations that currently have no UI, or document why they are intentionally unused.
   - Remove code only after confirming it is not required by an active or planned flow.
   - Confirm consistent loading, error, success, and cache-update behavior.

8. **Paymob end-to-end verification**
   - Verify the full sequence: create payment, receive checkout URL, complete test checkout, process callback, validate HMAC and amount/currency, mark payment successful, and grant enrollment.
   - Test failed, expired, repeated, and late callbacks, including idempotency and duplicate-enrollment protection.
   - If the external test environment remains unavailable, use a backend-controlled mock payment provider for local verification. Never trust a client-side payment-success flag.

### Phase 4 — Regression testing and project finalization

9. **Build, lint, and manual regression**
   - Run the frontend build and lint commands and the backend build.
   - Re-run relevant Postman regression cases after backend changes.
   - Test the student, instructor, and admin journeys in a browser, including protected routes, session restoration, token refresh, and logout.
   - Check responsive layouts, forms, loading/empty/error states, navigation, and dead buttons/links.
   - Automated unit and E2E tests remain deferred unless the final review identifies critical flows that justify adding them.

10. **Documentation and release readiness**
    - Keep this roadmap and the implementation/testing status in this README up to date.
    - Verify `.env.example` files and document required environment variables without committing secrets.
    - Review authorization, validation, error handling, data exposure, and project structure.
    - Review the final Git diff and branch/PR state before merging future work. Do not merge or rewrite branches without explicit approval.

### Optional features — after the core project is stable

- Student profile and account settings.
- Course ratings and reviews.
- Course completion status and certificates.
- Notifications for enrollment, course review, and learning activity.
- Live classes, chat, recommendations, and other larger features are intentionally out of the current core scope.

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

This project is a work in progress. Implemented backend modules and successful Postman checks do not imply that the frontend is fully integrated, that the external payment provider has been validated end to end, or that the application is production-ready.
