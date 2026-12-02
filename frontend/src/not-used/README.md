# Not Used Pages and Prototypes

This folder contains legacy pages and prototype components that are intentionally excluded from the active application.

They are not imported by `App.tsx`. Old URLs redirect to `/courses` where applicable.

## Archived pages

- `Search.tsx` — replaced by URL-backed search on the active Courses page.
- `CoursesPage.tsx` and `CoursesPage/` — legacy course catalog with hard-coded sample courses, fake prices/instructors, and incomplete filter controls. The active page is `Pages/Courses.tsx`.
- `Blog.tsx`, `BlogDetail.tsx`, `blog/`, and `blogdetails/` — static sample articles and placeholder content. The backend has no Blog API, so these are not presented as live content.
- `CourseCalendar1.tsx`, `CourseCalendar2.tsx`, `CourseCalendarPage.tsx` — calendar prototypes without backend support.
- `MeetingPage.tsx` — meeting prototype without backend support.
- `MemberShip.tsx` — membership/pricing prototype not included in the current MVP.

## Archive policy

Keep these files for reference only. Do not import them into active routes unless the corresponding feature is implemented and connected to real application data.
