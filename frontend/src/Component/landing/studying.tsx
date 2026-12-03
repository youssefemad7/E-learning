import { faCirclePlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

function HeroText() {
  return (
    <div className="col-span-12 mt-10 flex flex-col px-6 text-center md:col-span-6 md:mt-0 md:pl-[8%] md:pr-4 md:text-left lg:mt-[7%]">
      <h1 className="mt-10 text-3xl font-bold leading-tight text-white sm:text-4xl md:mt-20 md:w-[75%] md:text-5xl">
        <span className="text-[#F48C06]">Studying </span>
        Online is now much easier
      </h1>
      <p className="mx-auto mt-4 text-sm leading-relaxed text-white/90 sm:text-base md:mx-0 md:mt-6 md:w-[65%] md:text-lg">
        Discover courses, learn through organized lessons, and track your progress at your own pace.
      </p>
      <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:gap-6 md:mt-8 md:items-center">
        <Link to="/courses" className="w-full cursor-pointer rounded-full border border-white/40 bg-white/30 px-8 py-2.5 text-center font-bold text-white transition-colors duration-200 hover:bg-indigo-600 sm:w-auto">
          Explore courses
        </Link>
        <Link to="/home#what-is-totc" className="flex items-center gap-3 text-white transition-opacity hover:opacity-80">
          <FontAwesomeIcon icon={faCirclePlay} size="2x" />
          <span className="text-base font-medium">Learn about TOTC</span>
        </Link>
      </div>
    </div>
  );
}

function HeroBadges() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-label="Platform highlights">
      <div className="absolute -left-[5%] top-[8%] flex min-w-[160px] items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg xl:-left-[8%]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#23BDEE] font-bold text-white">01</span>
        <span className="text-sm font-semibold text-[#2F327D]">Published courses</span>
      </div>
      <div className="absolute -right-[2%] top-[38%] flex min-w-[170px] items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg xl:-right-[1%]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#2BD17E] font-bold text-white">✓</span>
        <span className="text-sm font-semibold text-[#2F327D]">Progress saved</span>
      </div>
      <div className="absolute -bottom-[2%] -left-[8%] flex min-w-[190px] items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#F88C3D] font-bold text-white">02</span>
        <span className="text-sm font-semibold text-[#2F327D]">Instructor workspace</span>
      </div>
    </div>
  );
}

function HeroImage() {
  return (
    <div className="col-span-12 mt-8 flex justify-center px-6 pb-12 md:col-span-6 md:mt-[8%] md:pb-0">
      <div className="relative w-full max-w-sm md:max-w-none">
        <img
          src="/istockphoto-2160439321-1024x1024.jpg"
          alt="Student studying online"
          className="mx-auto h-[440px] w-full rounded-2xl object-cover md:h-[520px] md:w-[88%]"
        />
        <HeroBadges />
      </div>
    </div>
  );
}

export function Studying() {
  return (
    <section className="grid min-h-[85vh] grid-cols-12 overflow-visible bg-[#00CBB8] pb-20 [clip-path:ellipse(100%_55%_at_50%_28%)] md:min-h-[90vh] md:pb-0">
      <HeroText />
      <HeroImage />
    </section>
  );
}
