import { Link } from "react-router-dom";
import { faSquare } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center bg-[#252641] px-4 py-10 md:py-14">
      <div className="mb-6 flex items-center gap-4">
        <div className="relative">
          <FontAwesomeIcon
            icon={faSquare}
            className="absolute -left-4 top-0 rotate-45 text-[#00FFF0]"
            size="2x"
          />
          <span className="relative z-10 text-xl font-bold text-white md:text-2xl">TOTC</span>
        </div>
        <div className="h-7 w-px bg-[#626381]" />
        <p className="text-center text-sm font-semibold text-white sm:text-base">
          Learn at your own pace
        </p>
      </div>

      <p className="mb-6 max-w-lg text-center text-sm text-[#B2B3CF]">
        Build practical skills with courses created by instructors on the TOTC platform.
      </p>

      <Link
        to="/courses"
        className="rounded-full bg-[#49BBBD] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
      >
        Explore courses
      </Link>

      <nav
        aria-label="Footer navigation"
        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#B2B3CF]"
      >
        <Link to="/home" className="hover:text-white">Home</Link>
        <Link to="/courses" className="hover:text-white">Courses</Link>
        <Link to="/blog" className="hover:text-white">Blog</Link>
      </nav>

      <p className="mt-6 text-center text-xs text-[#B2B3CF]">
        © {new Date().getFullYear()} TOTC. All rights reserved.
      </p>
    </footer>
  );
}
