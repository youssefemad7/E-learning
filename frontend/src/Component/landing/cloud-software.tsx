import { faBookOpen, faListCheck, faChartLine } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface SoftwareFeature {
  icon: IconDefinition;
  iconBg: string;
  title: string;
  description: string;
}

const features: SoftwareFeature[] = [
  {
    icon: faBookOpen,
    iconBg: "bg-[#5B72EE]",
    title: "Published Course Catalog",
    description: "Students can browse available courses and review course descriptions, levels, and prices before enrolling.",
  },
  {
    icon: faListCheck,
    iconBg: "bg-[#00CBB8]",
    title: "Structured Curriculum",
    description: "Instructors can arrange course content into sections and lessons, and choose which lessons are available as previews.",
  },
  {
    icon: faChartLine,
    iconBg: "bg-[#29B9E7]",
    title: "Saved Learning Progress",
    description: "Students can mark lessons complete or incomplete and return to their enrolled courses with progress saved.",
  },
];

function FeatureCard({ icon, iconBg, title, description }: SoftwareFeature) {
  return (
    <article className="relative mt-10 flex flex-col items-center rounded-xl bg-white px-6 pb-8 pt-14 text-center shadow-md">
      <div className={`absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full ${iconBg}`}>
        <FontAwesomeIcon icon={icon} size="2x" style={{ color: "#fff" }} />
      </div>
      <h3 className="mb-3 text-lg font-semibold leading-snug md:text-xl">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-500">{description}</p>
    </article>
  );
}

export function CloudSoftware() {
  return (
    <section className="bg-[#F7F8FC] px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            The essential <span className="text-[#00CBB8]">learning tools.</span>
          </h2>
          <p className="mx-auto max-w-xl leading-relaxed text-gray-500">
            Explore courses, manage curriculum, and follow learning progress with the features currently available on TOTC.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
