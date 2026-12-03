import { Link } from "react-router-dom";

interface AudienceCard {
  label: string;
  buttonLabel: string;
  buttonColor: string;
  image: string;
  to: string;
}

const audienceCards: AudienceCard[] = [
  {
    label: "FOR INSTRUCTORS",
    buttonLabel: "Create your instructor account",
    buttonColor: "bg-[#D8587E] hover:bg-indigo-600",
    image: "/confident-teacher-explaining-lesson-pupils 1.png",
    to: "/register",
  },
  {
    label: "FOR STUDENTS",
    buttonLabel: "Explore available courses",
    buttonColor: "bg-[#23BDEE] hover:bg-indigo-600",
    image: "/istockphoto-2160439321-1024x1024.jpg",
    to: "/courses",
  },
];

function AudienceCard({ label, buttonLabel, buttonColor, image, to }: AudienceCard) {
  return (
    <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-md sm:h-96">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-105" style={{ backgroundImage: `url('${image}')` }} />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center p-8 text-center">
        <h3 className="mb-4 text-2xl font-bold text-white sm:text-3xl">{label}</h3>
        <Link to={to} className={`w-fit rounded-full px-6 py-3 text-sm font-medium text-white transition-colors sm:px-8 sm:text-base ${buttonColor}`}>{buttonLabel}</Link>
      </div>
    </div>
  );
}

export function WhatIsTotc() {
  return (
    <section id="what-is-totc" className="px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-5 text-2xl font-bold text-[#2F327D] sm:text-3xl">What is <span className="text-[#00CBB8]">TOTC?</span></h2>
          <p className="mx-auto max-w-2xl leading-relaxed text-[#696984]">TOTC is a learning platform where instructors publish courses and students learn at their own pace, track lesson completion, and follow their progress.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-10">
          {audienceCards.map((card) => <AudienceCard key={card.label} {...card} />)}
        </div>
      </div>
    </section>
  );
}
