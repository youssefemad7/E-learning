export function Classroom() {
  return (
    <section className="px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-2 top-0 h-8 w-8 rounded-full bg-[#33EFA0] opacity-80 md:top-1 md:h-10 md:w-10" />
          <h2 className="relative z-10 mb-5 max-w-lg text-2xl font-bold leading-snug text-[#2F327D] sm:text-3xl lg:text-4xl">
            A simpler way to <span className="text-[#00CBB8]">learn and teach online</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#696984] sm:text-base">
            Discover published courses, follow structured lessons, and keep track of your learning progress. Instructors can create courses and organize their curriculum from one workspace.
          </p>
        </div>
        <div className="relative mt-6 flex justify-center md:mt-0">
          <div className="absolute -left-4 -top-4 z-0 h-20 w-20 rounded-xl bg-[#23BDEE] sm:h-28 sm:w-28 lg:h-36 lg:w-36" />
          <div className="absolute -bottom-4 -right-4 z-0 h-20 w-20 rounded-xl bg-[#33EFA0] sm:h-28 sm:w-28 lg:h-36 lg:w-36" />
          <img
            src="/confident-teacher-explaining-lesson-pupils 1.png"
            alt="Instructor teaching a lesson"
            className="relative z-10 w-full rounded-2xl object-cover shadow-lg sm:max-w-md lg:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}
