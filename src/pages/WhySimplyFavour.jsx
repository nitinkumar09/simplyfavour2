export default function WhySimplyFavour() {
  const features = [
    {
      title: "Elite Clientele, Discreet Service",
      desc: "We work with top-tier clients while ensuring complete confidentiality and white-glove service.",
    },
    {
      title: "Global Reach With Local Precision",
      desc: "Our international network delivers seamless experiences tailored to each locale's nuances.",
    },
    {
      title: "Strong Vendor Network & Exclusive Access To Iconic Venues",
      desc: "Leverage our exclusive partnerships with trusted vendors and landmark venues worldwide.",
    },
    {
      title: "Award-Winning Creative Teams",
      desc: "Our visionary teams craft immersive, unforgettable events that consistently earn industry accolades.",
    },
    {
      title: "Global Presence",
      desc: "With offices and expertise across continents, we create events that resonate universally.",
    },
    {
      title: "Turnkey Execution — From Concept To Curtain Call",
      desc: "From ideation to flawless delivery, we manage every detail so you don't have to.",
    },
  ];

  return (
    <section
      className="relative w-full overflow-hidden py-16 px-4 md:px-8"
      style={{
        background:
          "linear-gradient(160deg, #6aaa00 0%, #7cb518 40%, #8dc63f 100%)",
      }}
    >
      {/* Subtle lighter green blob bottom-right */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #b5e853 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-[55%] flex flex-col">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-white/80 text-base">⊙</span>
            <span className="text-white/90 text-xs font-bold tracking-widest uppercase">
              OUR FEATURES
            </span>
          </div>

          {/* Heading */}
          <h2
            className="text-white font-extrabold mb-6 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}
          >
            Why Simply Favour?
          </h2>

          {/* Vertical timeline line + description */}
          <div className="relative flex gap-5 mb-6">
            {/* Dotted vertical line with top and bottom dots */}
            <div className="flex flex-col items-center flex-shrink-0 mt-1">
              <div className="w-3 h-3 rounded-full bg-white flex-shrink-0" />
              <div
                className="w-px flex-1 mt-1"
                style={{
                  background:
                    "repeating-linear-gradient(to bottom, white 0px, white 5px, transparent 5px, transparent 10px)",
                  minHeight: "520px",
                }}
              />
              <div className="w-3 h-3 rounded-full bg-white flex-shrink-0 mt-1" />
            </div>

            {/* Text + Cards */}
            <div className="flex flex-col gap-4 flex-1">
              {/* Description text */}
              <p className="text-white text-sm md:text-base leading-relaxed text-justify mb-2">
                With a legacy of excellence and a discerning clientele, Ikkaros
                Events is the preferred partner for{" "}
                <strong>visionaries, leaders, and luxury brands</strong> who
                demand nothing but the best.
              </p>

              {/* Feature cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="bg-white/20 backdrop-blur-sm rounded-2xl p-5 flex flex-col gap-2"
                    style={{ border: "1px solid rgba(255,255,255,0.25)" }}
                  >
                    <h3 className="text-green-900 font-bold text-sm leading-snug">
                      {feature.title}
                    </h3>
                    <p className="text-white text-xs leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-[45%] flex-shrink-0 self-center">
          <img
            src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/event-organizer-with-clipboard-pointing-at-table-with-festive-setting-near-woman-in-banquet-hall.jpg"
            alt="Event Organizer"
            className="w-full h-[500px] lg:h-[560px] object-cover rounded-2xl shadow-2xl"
          />
        </div>
      </div>

      {/* Fixed Right Social Sidebar */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col">
        <div className="bg-black flex items-center justify-center w-10 h-10 cursor-pointer">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
        <div
          className="flex items-center justify-center w-10 cursor-pointer"
          style={{
            background: "linear-gradient(180deg, #7c3aed 0%, #6d28d9 100%)",
            padding: "16px 8px",
          }}
        >
          <span
            className="text-white text-xs font-semibold tracking-widest"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            ✉ Contact Us
          </span>
        </div>
        <a
          href="#"
          className="flex items-center justify-center w-10 h-10 bg-blue-700 hover:bg-blue-800 transition-colors"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
          </svg>
        </a>
        <a
          href="#"
          className="flex items-center justify-center w-10 h-10 hover:opacity-90 transition-opacity"
          style={{
            background: "linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)",
          }}
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle
              cx="17.5"
              cy="6.5"
              r="1"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
