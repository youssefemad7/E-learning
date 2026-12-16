# E-Learning Platform

A full-stack online learning platform built with React, NestJS, TypeScript, and MongoDB. Students can discover courses, enroll in free courses or use a demonstrative payment flow for paid courses, study lessons, and track learning progress. Instructors can create and manage courses and lessons, while administrators manage users, categories, and course reviews.

> **Project status:** Phase 1 (frontend integration), Phase 2 (Admin Overview), and Phase 3 items 6 (Admin Users Management) and 7 (Admin Course Management UI) are complete. The Admin Users role-filter correction has been applied. Hard deletion, a user-detail endpoint, and user pagination are intentionally out of scope for this MVP; Admin accounts are protected from modification. Admin Course Management is implemented as one unified page for course listing, status filtering, review, approval/rejection, and unpublishing. This was a frontend-only change: existing backend behavior was intentionally left unchanged, and Admin create/edit/delete controls were not added to the page. Phase 3 item 8 (Course Discovery Search and Pagination Refinement) is complete. The user confirmed that its Postman/browser checks and relevant build/lint runs completed successfully without errors. Paymob's successful hosted checkout and callback flow has not yet been verified end to end. The Home page uses live course/category data; decorative dashboard illustrations are illustrative rather than live records.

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
| Users | User persistence; admin-only listing with search/role filters, student/instructor creation, profile/role updates, and account activation/deactivation. Admin accounts cannot be modified; hard deletion is not supported |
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
- Home course cards and Course discovery use live course/category APIs. Course discovery already has backend pagination (`pageNumber`/`coursePerPage`), server-side category hierarchy and level filters, URL-synchronized query parameters, and dynamic next-page detection by checking whether the following API page contains results. The current API response is an array without total-count/total-pages metadata. Course text search is handled by the backend across title, description, and level before pagination. The discovery page sends the debounced URL search value together with the existing category/level filters, and preserves URL state and dynamic next-page detection. The backend currently allows at most 50 courses per request.
- Course details and curriculum use live API data. Students can enroll in free courses or continue to checkout for paid courses.
- The student learning page loads lesson data and course progress, supports lesson navigation, and toggles lessons between complete and incomplete with persisted updates.
- My Learning lists active enrollments and fetches progress for each enrolled course through React Query `useQueries()` (one course-progress query per course). It includes progress bars, lesson completion counts, loading/error/empty states, and Continue Learning links.
- The instructor workspace supports course creation/editing/deletion, submit-for-review/unpublish actions, lesson creation/editing/deletion, section renaming, and section/lesson reordering.
- Admin screens include full user management (search/filter, create student/instructor, edit profile/role, activate/deactivate), category CRUD, the Admin Overview, and a unified Admin Course Management page. The course page lists all courses, filters by status, displays instructor/course information, supports approve/publish and reject-with-reason for pending submissions, and allows published courses to be unpublished. It also includes course-details links and pagination. The page reuses the existing review route and hooks; no backend changes or Admin create/edit/delete controls were added.
- Checkout starts a backend payment and redirects to the returned Paymob hosted checkout URL. The frontend does not collect or store card details.
- Payment History is implemented using the existing payment APIs.
- Role-protected routes and responsive role-specific navigation are in place. The static editorial Blog and BlogDetail UI are presentation-only pages; they do not call a Blog API or persist content. Legacy Search/CoursesPage, calendar, meeting, and membership prototypes remain archived under `frontend/src/not-used`; their old routes redirect to the course catalog. The Home page's feature copy describes implemented course, curriculum, and progress workflows rather than unsupported live-class, quiz, attendance, or analytics features.
- The Admin Overview/Dashboard is implemented and verified as a read-only monitoring page. Admin Users Management (Phase 3 item 6) and the unified Admin Course Management UI (Phase 3 item 7) are implemented within the agreed MVP scope.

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

Copy the example environment file, then replace every placeholder with your own values:

    cp .env.example .env

On Windows PowerShell:

    Copy-Item .env.example .env

Set the required MongoDB, JWT, frontend-origin, and Paymob values in `.env`. Paymob credentials are only needed when testing paid-course checkout.

### 3. Configure and run the frontend

Open a second terminal:

    cd frontend
    npm install
    npm run dev

Copy the frontend example file and configure the backend API URL:

    cp .env.example .env

On Windows PowerShell:

    Copy-Item .env.example .env

Set `VITE_API_URL` to your backend API base URL (for example, `http://localhost:3000`). Vite will print the local development URL in the terminal.

## Environment Variables

The repository includes safe templates that list the variables expected by the current code:

- Backend template: [`backend/.env.example`](backend/.env.example)
- Frontend template: [`frontend/.env.example`](frontend/.env.example)

Copy each template to a local `.env` file in the same directory and replace the placeholders. Never commit local `.env` files or real credentials.

### Backend — backend/.env

| Variable | Purpose |
| --- | --- |
| `PORT` | Port used by the NestJS server |
| `MONGO_URI` | MongoDB connection string |
| `FRONTEND_URL` | Exact frontend origin allowed by CORS |
| `JWT_SECRET` | Secret used to sign access tokens |
| `JWT_EXPIRES_IN` | Access-token lifetime (for example, `15m`) |
| `JWT_REFRESH_SECRET` | Separate secret used to sign refresh tokens |
| `JWT_REFRESH_EXPIRES_IN` | Refresh-token lifetime (for example, `7d`) |
| `PAYMOB_API_KEY` | Paymob API key for the Legacy Accept API |
| `PAYMOB_INTEGRATION_ID` | Numeric Paymob payment integration ID |
| `PAYMOB_IFRAME_ID` | Numeric Paymob IFrame ID |
| `PAYMOB_HMAC_SECRET` | Secret used to verify Paymob callback signatures |

Use separate, strong, randomly generated values for `JWT_SECRET` and `JWT_REFRESH_SECRET`. Paymob values are needed only to exercise the paid-checkout integration.

### Frontend — frontend/.env

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend API base URL, including protocol and port (for example, `http://localhost:3000`) |

**Important:** Vite exposes variables prefixed with `VITE_` to client-side code. Never put secrets, database credentials, JWT signing secrets, or Paymob private credentials in frontend environment variables.

## Backend API Overview

| Route group | Purpose |
| --- | --- |
| /auth | Register, login, refresh session, and logout |
| /user | Admin-only user listing with search/role filters, student/instructor creation, profile/role updates, and activation/deactivation |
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
- Backend production build (`npm run build`) completed successfully with no errors during final release-readiness checks.
- Frontend TypeScript verification and production build (`npm run build`) completed successfully. Vite emitted a non-blocking warning that a minified JavaScript chunk exceeds 500 kB; the build still completed successfully.
- Frontend lint verification (`npm run lint`) was completed during the earlier verification phase.

### Deferred / Not yet completed

- End-to-end Paymob Test Mode checkout and real provider callback verification remain externally blocked. The application creates the payment/order/payment key and redirects to the hosted checkout URL, but the hosted form currently remains stuck on a loading spinner and has shown a wallet-details validation message. The user has been advised to contact Paymob to confirm/enable a compatible card Test Integration and IFrame. This is an external provider/account dependency, not a remaining coding task. Do not claim successful payment, callback, or enrollment verification. A backend-controlled mock payment adapter is not currently in scope.
- Feature-level automated backend unit tests (.spec.ts) and backend E2E tests (.e2e-spec.ts) remain deferred.

### Known items to recheck

- Paymob's hosted checkout currently opens but does not render the Submit button; it remains on a loading spinner. A wallet-related validation message (`All wallet detail fields are mandatory`) was also observed while testing card details. The available Test Mode integrations are 5237480 (UIG), 5237475 (PAYPAL), and 5237463 (VPC); a compatible Card Test Integration/IFrame has not been confirmed by Paymob. Treat this as an external provider configuration issue pending Paymob support. Do not treat the gateway payment, callback, or enrollment as successfully verified.

Manual Postman testing is useful API verification, but it does not automatically cover browser behavior, all integration combinations, or regressions after future code changes.

## Development Roadmap

The backend's main feature modules, Phase 1 frontend integration, Phase 2 Admin Overview, and Phase 3 items 6–8 are complete. Phase 3 items 6–9 are closed for the agreed MVP coding scope. Paymob's external Test Mode checkout remains an explicitly documented provider dependency, not a pending coding task. Phase 4 items 10 (Browser Testing and Role-based User Journeys), 11 (Backend Regression and Final Quality Checks), and 12 (Documentation and Release Readiness) have been completed and confirmed by the user. Final backend and frontend production builds passed; the frontend build reports a non-blocking large-chunk warning.

> **Working rules**
> - Preserve the existing UI and make focused changes. Do not replace complete pages or redesign existing flows without reviewing the impact first.
> - The Blog remains static presentation UI for this project phase. Do not add Blog API or backend integration unless the project scope is explicitly changed.
> - Continue using manual Postman regression checks for backend APIs. Automated unit and E2E tests are deferred for now and can be reconsidered during final review.
> - Implement and verify one roadmap item at a time. Update the status here before moving to the next item.
> - The user implements application code locally and reviews each step collaboratively. Do not make application-code changes directly on GitHub unless explicitly requested. README/roadmap updates may be made when the user explicitly asks.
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



### Phase 2 — Admin Overview (Completed)

<badge>Completed</badge>

**Goal:** Give administrators a reliable, read-only overview of the platform using real database data, without mixing monitoring with destructive management actions.

4. **Admin Overview backend — Completed**
   - Added a dedicated `AdminDashboardModule` with an admin-only overview endpoint: `GET /admin-dashboard/overview`.
   - Protected the endpoint with the existing JWT and admin-role guards.
   - Aggregated user counts by role, course counts by status, category total, active enrollments, and successful EGP payment totals in MongoDB.
   - Returned explicit totals and zero-valued status/role groups where appropriate.
   - Verified authorization and response data manually through Postman.

5. **Admin Overview frontend — Completed**
   - Added the overview API service and React Query hook.
   - Added the responsive Admin Overview page at `/admin/dashboard`.
   - Displayed user distribution, course statuses, category/enrollment totals, and successful payment metrics using the backend response.
   - Added loading, error/retry, refresh, and zero-data handling.
   - Added the route and admin navigation link.
   - Verified the page, live data, charts, links, build, and lint manually.

**Phase 2 exit status:** Admin Overview is closed. User management and Admin Course Management are tracked separately under Phase 3 items 6 and 7.

### Phase 3 — Admin Management and Course Discovery

**Goal:** Complete Admin Management and server-side course discovery, and implement the demonstrative payment integration boundary.

6. **Admin Users Management — Backend and Frontend — Completed**
   - Added admin-only `GET /user` with optional name/email search and role filtering (student, instructor, admin).
   - Added admin-only `POST /user` to create student/instructor accounts; public/admin creation of another Admin account is not allowed.
   - Added admin-only `PATCH /user/:userId` for name, email, role, and `isActive` updates. Admin accounts are protected from modification.
   - Added frontend API services, React Query hooks, and the `/admin/users` management page with search, role filtering, create/edit actions, and activate/deactivate controls. The Admin role-filter bug was corrected by passing the selected role through to `useUsers` rather than converting `admin` to `undefined`.
   - Deactivating an account clears its refresh-token hash; login, refresh, and JWT authentication reject inactive accounts.
   - **Intentional MVP scope:** no hard-delete endpoint, user-details endpoint, or user pagination. Deactivation preserves historical relationships and records. These are not pending tasks unless the product scope changes.
   - Backend API checks were performed through Postman. The frontend page, edit flow, and Admin role filter have been integrated and checked. Broader browser coverage remains part of the final verification phase.

7. **Admin Course Management UI — Completed**
   - Unified the existing Admin review workflow and broader course listing into one page: `AdminReviewPage.tsx`. The existing route `/admin/reviews` is preserved; no duplicate Admin Courses page was introduced.
   - Added status tabs for All Courses, Pending Reviews, Published, Rejected, Unpublished, and Drafts.
   - Displayed course information and the related instructor's name/email, with a link to the course details page.
   - Preserved the review actions: approve/publish pending courses and reject them with a required reason. Added the ability to unpublish published courses.
   - Added pagination and updated the Navbar and Admin Dashboard quick-link wording to **Course Management**.
   - **Scope decision:** this was a frontend-only implementation. Existing backend services, controllers, permissions, and behavior were intentionally left unchanged. Admin create/edit/delete controls were not added to this page; the page focuses on listing, reviewing, and moderating course publication status.
   - Verified the updated UI locally and pushed the changes to the `main` branch.

**Phase 3 items 6–8 exit status:** Admin Users Management, the agreed Admin Course Management UI, and Course Discovery Search and Pagination Refinement are complete.

8. **Course Discovery Search and Pagination Refinement — Completed**
   - **Backend — Controller:** Add an optional `search` query parameter to `GET /courses` in `backend/src/courses/courses.controller.ts` and pass it to the existing `CoursesService.findAll()` method. Keep the existing endpoint and other query parameters; do not add a separate search endpoint.
   - **Backend — Service:** Extend the existing `findAll()` method in `backend/src/courses/courses.service.ts` to search course `title`, `description`, and `level`. Trim the search input, escape regular-expression special characters, and use case-insensitive matching. Combine the text-search conditions with the existing category, level, and status filters rather than replacing them.
   - **Backend — query behavior:** Apply the existing role-based visibility rules together with the search conditions: Admin can see all statuses unless a status is requested; Instructor can see only their own courses; Student can see published courses only. Keep sorting by title and apply `skip`/`limit` after all filters so search is performed across the full matching set before pagination.
   - **Backend — scope:** Keep the current array response and dynamic next-page strategy. Do not add `totalCount`/`totalPages` metadata unless a demonstrated UI requirement makes it necessary. Do not change the database schema, roles, permissions, or course lifecycle.
   - **Backend — manual verification:** Use Postman to check title/description/level matching, case-insensitive search, empty search, special characters, search combined with category and level, pagination after search, and role/status visibility for Student, Instructor, and Admin.
   - **Frontend — API service:** Add optional `search` to `GetCoursesParams` in `frontend/src/services/ApiCourses.ts`. Reuse the existing `findAll()` API function.
   - **Frontend — React Query:** Review `frontend/src/features/Courses/useCourses.ts`. Its query key already includes the params object; preserve that behavior and ensure every request/cache key distinguishes the active search and filters. Include search in the next-page check query key as well.
   - **Frontend — discovery page:** Update `frontend/src/Pages/Courses.tsx` to send the URL's `q` value to the backend, remove the current-page local text filtering, and render the courses returned by the API. Keep category/level filters, URL query parameters, course cards, and the existing dynamic next-page detection.
   - **Frontend — pagination and URL state:** Ensure the next-page request uses the same search/category/level filters as the current-page request. Changing search or filters must reset the page to 1. Direct links containing `q`, `category`, `level`, and `page` should restore the corresponding discovery state.
   - **Frontend — typing behavior:** Add a modest debounce (approximately 400–500 ms) to avoid sending a request for every keystroke, while keeping the URL and input state synchronized and avoiding stale results being shown as if they matched a newer query.
   - **Frontend — scope:** Preserve the existing course discovery layout and course-card design. Do not add advanced search infrastructure, a new search module, or unrelated discovery features.
   - **End-to-end manual verification:** Test a matching course that is not on the first page, search with category and/or level, clearing search, empty results, next/previous page navigation, changing filters while on a later page, direct URL loading, and consistent results when moving between pages.
   - **Implementation review:** The controller passes the optional `search` query to the service; the service trims and escapes the term, performs case-insensitive matching across title/description/level, combines it with category/level/status and role visibility, then paginates the matching set. The API type, React Query key, discovery-page request, next-page key, debounce, URL synchronization, and page reset behavior are implemented.
   - **Verification:** The user confirmed that the item-specific checks and relevant build/lint runs completed successfully without errors. Item 8 is closed; proceed to item 9.

9. **Payment integration implementation — Coding scope closed; external provider verification deferred**
   - Implemented the backend Paymob integration boundary: create a local payment, authenticate with Paymob's Legacy Accept API, create an order, generate a payment key, and return the hosted IFrame checkout URL.
   - Store the Paymob order ID for callback lookup. The backend retains trusted callback processing, HMAC verification, amount/currency checks, payment status handling, expiration, idempotency, and enrollment-after-verified-success logic.
   - Frontend checkout redirects to the hosted Paymob URL and does not collect or store card details.
   - The user confirmed that local payment creation, Paymob order creation, payment-key generation, and opening the hosted checkout page work. The hosted checkout form currently remains stuck on a loading spinner instead of displaying Submit, and Paymob displayed `All wallet detail fields are mandatory` during card testing.
   - The available Test Mode integrations shown in the dashboard are 5237480 (UIG), 5237475 (PAYPAL), and 5237463 (VPC). A compatible Card Test Integration/IFrame has not been confirmed. The user should follow up with Paymob support to confirm/enable the correct card Test Integration and compatible IFrame.
   - **Completion boundary:** Close this roadmap item for application-coding purposes. Do not claim end-to-end payment success: a successful card transaction, provider callback/HMAC verification, successful payment status transition, and enrollment grant have not yet been demonstrated. These remain external Paymob verification dependencies and may be revisited if Paymob resolves the account/IFrame configuration. Do not add a mock provider or further payment code changes unless explicitly agreed.
   - This remains a demonstrative/test integration, not a production payment launch.

**Phase 3 exit status:** Items 6–9 are closed for the agreed coding scope. External Paymob Test Mode checkout verification is documented as a provider dependency. Proceed to Phase 4.

### Phase 4 — Full Application Verification and Finalization

10. **Browser testing and role-based user journeys — Completed**
    - Test complete student flows: register/login, browse/search/filter/paginate courses, view details, enroll in a free course, proceed through paid checkout as far as the test provider allows, view My Learning, open lessons, update progress, and view payment history.
    - Test instructor flows: create/edit a course, manage curriculum, submit for review, and verify review-state behavior.
    - Test admin flows: view overview, manage users, manage categories, review courses, and manage courses.
    - Verify protected routes, session restoration, token refresh, logout, navigation, responsive layouts, and direct URL access.
    - Check forms, validation messages, loading/error/empty states, and dead buttons/links.

11. **Backend regression and final quality checks — Completed**
    - Re-run relevant Postman regression cases after backend changes, including the two known category/course validation cases.
    - Run the backend build after backend changes.
    - Re-run frontend build and lint after the final frontend changes.
    - Automated unit and E2E tests remain deferred unless the final review identifies a critical flow that justifies adding them.

12. **Documentation and release readiness — Completed**
    - **Documentation and environment setup — Completed:** Added `backend/.env.example` and `frontend/.env.example`, documented every variable used by the current code, and added setup instructions for copying each template to a local `.env`. No real credentials are included.
    - **Remote security review — Reviewed:** Checked the authentication/session flow, role guards, admin user operations, course access rules, payment ownership, and Paymob callback verification. Admin user search now escapes regular-expression characters and both user/course search inputs are limited to 100 characters.
    - **Repository hygiene — Reviewed:** Added a root `.gitignore` for environment files and generated artifacts. The current `main` tree contains only the two intended `.env.example` files among environment-file paths; no obvious secret/credential-named files are tracked. The repository still has older non-main branches and `main` branch protection is disabled; no branches were deleted or settings changed.
    - **Local Git review — Passed:** The user confirmed `git status` reports a clean working tree on `main`, up to date with `origin/main`; both `git diff` and `git diff --cached` returned no output. After both production builds, `git status` remained clean, confirming generated build output did not introduce tracked or untracked changes.
    - **Final build verification — Passed:** Backend `npm run build` completed without errors. Frontend `npm run build` completed successfully (`tsc -b` and `vite build`); the only reported issue was the non-blocking chunk-size warning above.
    - Record known limitations honestly; completion of this learning MVP does not imply production readiness.

### Phase 5 — Infrastructure, Performance, Deployment, and CI/CD

**Status:** Planned — the existing MVP remains the completed baseline. This phase adds infrastructure and deployment capabilities without reopening completed application features unless a real integration requirement is discovered.

**Goal:** Learn and apply Docker, Redis, AWS, and GitHub Actions on the existing E-learning project. The user is learning these technologies during implementation; each item must begin with a conceptual explanation and guided practice before project changes are made. Do not assume prior Docker, Redis, or AWS knowledge.

**Learning and implementation workflow**
- Explain the problem each technology solves and its core concepts before using it.
- Introduce only the concepts and commands needed for the current task; use official documentation and focused videos/tutorials as supplementary references rather than requiring a complete course before implementation.
- Apply each concept to this repository in small, reviewable steps. Explain every important file, configuration, command, and trade-off.
- The user should implement meaningful parts locally and receive review and debugging guidance. Do not simply deliver unexplained files or large code changes.
- Verify each item before moving to the next, and update this roadmap when its acceptance criteria are met.
- Continue working on `main` only, consistent with the repository workflow.
- Review AWS pricing and configure budget alerts before creating resources that may incur charges. Avoid leaving unused paid resources running.

#### 5.1 Docker and containerization — Planned

**Learning topics**
- Containers vs. virtual machines; images vs. containers.
- Dockerfiles, build context, layers, image tags, ports, volumes, networks, and environment variables.
- Multi-stage builds and production images.
- Docker Compose and the container lifecycle.
- Logs, troubleshooting, and basic image hygiene.

**Implementation tasks**
- Inspect the existing frontend/backend package scripts, build outputs, runtime requirements, ports, and environment-variable usage before writing Docker configuration.
- Add a production-appropriate Dockerfile for the NestJS backend.
- Add a production-appropriate Dockerfile for the React/Vite frontend. Decide whether to serve the built static assets through a lightweight web server container.
- Use multi-stage builds where appropriate and add root/backend/frontend `.dockerignore` rules as justified by the final build contexts.
- Add a root `compose.yaml` to orchestrate the frontend and backend locally, with clear ports, environment configuration, and a shared network.
- Keep secrets out of images and source control. Document how local environment files are supplied at runtime.
- Keep MongoDB Atlas as the current database by default. Do not migrate the database into a container just to use Docker; a local MongoDB container may be an optional isolated learning exercise.
- Document common commands for building, starting, stopping, inspecting, and viewing logs.

**Acceptance criteria**
- The frontend and backend can be built and started using Docker Compose on a clean machine with Docker installed.
- The application can reach the existing MongoDB Atlas database using runtime configuration.
- No real credentials are baked into images or committed.
- Startup, shutdown, logs, and basic troubleshooting are understood and documented.

#### 5.2 Redis and caching — Planned

**Learning topics**
- Redis as an in-memory data store; keys, values, data structures, TTL, and cache-aside.
- Cache keys, cache misses/hits, expiration, invalidation, and stale-data risks.
- Connection management, failure handling, and the difference between cache data and the source of truth.

**Implementation tasks**
- Run Redis locally as a Docker Compose service and configure the NestJS backend to connect through environment variables.
- Integrate Redis with NestJS using a maintainable provider/module approach.
- Identify suitable read-heavy data before caching. Initial candidates are category data and published-course discovery results.
- Design cache keys to include every relevant query dimension, including pagination, search, category, level, and any visibility/status dimension that affects the response.
- Set reasonable TTL values and document why they differ by data type.
- Invalidate or refresh affected cache entries when categories or courses are created, edited, deleted, published, rejected, or unpublished, as applicable to the actual cached queries.
- Handle Redis connection failures gracefully so a cache outage does not unnecessarily make core database-backed functionality unavailable.
- Verify cache hits, misses, expiration, invalidation, and behavior when Redis is stopped.
- Consider Redis-backed rate limiting only after the caching implementation is understood and verified; it is a secondary optional task, not a prerequisite for completing caching.

**Acceptance criteria**
- At least one meaningful read path uses Redis caching.
- Cache keys correctly distinguish different filters and pages.
- Relevant mutations do not leave incorrect stale results.
- TTL and Redis-outage behavior are tested and documented.
- MongoDB remains the source of truth.

#### 5.3 Testing and quality checks — Planned

**Goal:** Establish repeatable checks for the existing application and the new infrastructure integrations before deployment.

**Implementation tasks**
- Review the current backend and frontend scripts and decide which automated checks are practical without expanding test scope unnecessarily.
- Add focused automated tests for high-value behavior where appropriate, including Redis cache key behavior, cache invalidation, and critical service logic.
- Re-run backend build and frontend type-check/build/lint.
- Perform API regression checks for authentication, authorization, course discovery, enrollment, progress, and payment boundaries.
- Perform browser/manual regression checks for student, instructor, and admin journeys.
- Test the Docker Compose startup and application connectivity.
- Test Redis hit/miss, expiry, invalidation, and failure scenarios.
- Maintain a concise regression checklist and record any known external Paymob limitation honestly.

**Acceptance criteria**
- Agreed checks run successfully and repeatably.
- Critical existing user journeys still work after infrastructure changes.
- New Redis and Docker behavior has been verified.
- Deferred tests are documented rather than represented as completed.

#### 5.4 CI foundation with GitHub Actions — Planned

**Implementation tasks**
- Learn workflow files, triggers, jobs, steps, runners, actions, artifacts, and secrets.
- Add a GitHub Actions workflow for pushes to `main` and, where useful, pull requests.
- Install dependencies reproducibly using the repository lockfiles.
- Run backend checks/build and frontend lint/type-check/build using the scripts actually available in each package.
- Add the focused automated tests introduced in item 5.3 to CI.
- Review workflow logs and intentionally test a failing check so the user understands how CI reports failures.
- Keep deployment out of this initial workflow; first make CI reliable.

**Acceptance criteria**
- A push to `main` triggers the configured checks.
- Workflow failures are visible and actionable.
- A successful workflow demonstrates that the checked code passes the agreed automated quality gates.

#### 5.5 AWS fundamentals and deployment architecture — Planned

**Learning topics**
- AWS accounts, Regions, IAM users/roles/policies, least privilege, networking, and Security Groups.
- Container registries and runtime services.
- Secrets/configuration management, logs, HTTPS, domains, and cost awareness.

**Architecture to evaluate (not a final commitment until pricing and requirements are reviewed)**
- Backend container image stored in Amazon Elastic Container Registry (ECR).
- Backend container runtime evaluated between Amazon ECS with AWS Fargate and simpler suitable alternatives based on cost, learning value, and operational needs.
- Frontend deployed as static built assets with an appropriate hosting/CDN option, or as a container if there is a concrete reason.
- MongoDB remains on MongoDB Atlas unless a separate, justified database migration decision is made.
- Redis hosting choice is evaluated separately based on cost, availability, and operational complexity.
- CloudWatch may be used for basic AWS logs and diagnostics; a separate Prometheus/Grafana monitoring stack is not in this phase.

**Implementation tasks**
- Review current AWS pricing and free-tier/credit eligibility at the time of implementation; do not assume a service is free.
- Set a budget and billing alerts before provisioning billable resources.
- Choose a Region and a minimal architecture suitable for a learning/demo project.
- Configure IAM permissions using least privilege. Prefer GitHub Actions OIDC role assumption for CI/CD when supported and appropriate, rather than long-lived AWS access keys.
- Configure required networking and access controls.
- Create ECR repositories and the selected runtime/hosting resources.
- Decide how application secrets and runtime configuration will be stored securely.
- Document resource ownership, expected cost drivers, and cleanup steps to avoid ongoing charges.

**Acceptance criteria**
- The user can explain the selected AWS architecture and its main cost/security trade-offs.
- Required AWS resources and permissions are configured with least privilege.
- A documented cleanup path exists for resources that are no longer needed.

#### 5.6 First manual deployment — Planned

**Implementation tasks**
- Build production Docker images and push the backend image to ECR.
- Deploy the backend using the selected AWS runtime.
- Deploy the frontend using the selected hosting approach.
- Configure runtime environment variables and secrets securely; never place backend secrets in frontend `VITE_*` variables.
- Connect the deployed backend to MongoDB Atlas and the selected Redis service.
- Configure frontend API base URL, CORS, cookie behavior, and HTTPS. Recheck cross-site cookie attributes and credentialed requests because authentication uses an HTTP-only refresh-token cookie.
- Configure a domain if one is chosen; verify TLS/HTTPS.
- Inspect logs and test the public application in a real browser.
- Verify login/session refresh/logout, course discovery, enrollment, lesson access, progress, and admin/instructor workflows.
- Test payment only to the extent supported by the external Paymob Test Mode account. Do not claim successful hosted payment, callback, or enrollment verification until demonstrated end to end.

**Acceptance criteria**
- The application is reachable through a public URL over HTTPS.
- Frontend and backend communicate correctly in the hosted environment.
- Database and Redis connectivity work.
- Critical role-based journeys pass the deployment smoke checklist.
- Known Paymob provider limitations remain clearly documented.

#### 5.7 Continuous Deployment (CD) — Planned

**Implementation tasks**
- Extend the proven CI workflow only after a successful manual deployment.
- Configure GitHub Actions authentication to AWS, preferably through OIDC and a narrowly scoped IAM role.
- Automate production image builds and publishing to ECR.
- Trigger deployment only after the required CI checks pass.
- Use clear image tags and deployment logs so a release can be traced to a Git commit.
- Verify the deployed version after each release and document a practical rollback/recovery approach.
- Keep secrets out of workflow logs and repository files.

**Acceptance criteria**
- A qualifying update to `main` passes CI before deployment.
- The workflow publishes and deploys the intended version.
- The deployment result can be traced to its source commit.
- Failure handling and a rollback/recovery procedure are understood and documented.

**Phase 5 completion criteria:** Docker-based local execution, verified Redis caching, repeatable quality checks, a cost-aware AWS deployment, and a working GitHub Actions CI/CD pipeline are complete and documented.

**Explicit exclusions for this phase**
- Kubernetes.
- Kafka and RabbitMQ.
- A separate Prometheus/Grafana monitoring stack.
- Unrelated product features or a database migration without a demonstrated need.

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
