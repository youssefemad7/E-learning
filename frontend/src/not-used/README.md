# Not Used Pages and Prototypes

This folder contains legacy pages and prototype components that are intentionally excluded from the active application.

They are not imported by `App.tsx`. Old URLs redirect to `/courses` where applicable.

## Archived pages

- `Search.tsx` — replaced by URL-backed search on the active Courses page.
- `CoursesPage.tsx` and `CoursesPage/` — legacy course catalog with hard-coded sample courses, fake prices/instructors, and incomplete filter controls. The active page is `Pages/Courses.tsx`.
- `CourseCalendar1.tsx`, `CourseCalendar2.tsx`, `CourseCalendarPage.tsx` — calendar prototypes without backend support.
- `MeetingPage.tsx` — meeting prototype without backend support.
- `MemberShip.tsx` — membership/pricing prototype not included in the current MVP.

## Active editorial UI

The Blog and BlogDetail pages are active again under `Pages/`, with their components under `Component/blog/` and `Component/blogdetails/`. They are static front-end editorial previews only; there is no Blog API, database persistence, author management, or publishing workflow yet.

## Archive policy

Keep archived files for reference only. Do not import them into active routes unless the corresponding feature is implemented and connected to real application data.
