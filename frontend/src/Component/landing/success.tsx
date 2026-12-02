interface LearningHighlight {
  value: string;
  label: string;
}

const highlights: LearningHighlight[] = [
  { value: "Discover", label: "Explore published courses across different topics." },
  { value: "Learn", label: "Follow organized lessons at your own pace." },
  { value: "Progress", label: "Keep track of the lessons you have completed." },
  { value: "Teach", label: "Create courses and submit them for review." },
];

function HighlightItem({ value, label }: LearningHighlight) {
  return (
    <article className="flex flex-col items-center px-4 text-center">
      <span className="mb-2 bg-gradient-to-r from-[#136CB5] to-[#49BBBD] bg-clip-text text-3xl font-bold text-transparent sm:text-4xl md:text-5xl">
        {value}
      </span>
      <p className="max-w-[15rem] text-sm leading-relaxed text-gray-600 sm:text-base">
        {label}
      </p>
    </article>
  );
}

export function Success() {
  return (
    <section className="px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto mb-12 max-w-4xl text-center">
        <h2 className="mb-5 text-3xl font-bold text-[#2F327D] sm:text-4xl">
          Learning that moves with you
        </h2>
        <p className="mx-auto max-w-2xl leading-relaxed text-[#696984]">
          Discover courses, learn through structured lessons, and follow your progress
          in one place.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {highlights.map((item) => (
          <HighlightItem key={item.value} {...item} />
        ))}
      </div>
    </section>
  );
}
