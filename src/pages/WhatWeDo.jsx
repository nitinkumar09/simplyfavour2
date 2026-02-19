export default function WhatWeDo() {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Subtle pink gradient top-right */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch">
        {/* LEFT: Image */}
        <div className="w-full lg:w-[43%] flex-shrink-0">
          <img
            src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/business-woman-using-digital-tablet-with-calendar-planner-and-organizer-to-plan-and-reminder.jpg"
            alt="Business Woman with Tablet"
            className="w-full h-[500px] lg:h-full object-cover object-top"
            style={{ minHeight: "520px" }}
          />
        </div>

        {/* RIGHT: Content */}
        <div className="w-full lg:w-[57%] flex flex-col justify-start px-6 md:px-10 lg:px-12 py-10 lg:py-12">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-green-600 text-base">⊙</span>
            <span className="text-green-700 text-xs font-bold tracking-widest uppercase">
              OUR VALUE
            </span>
          </div>

          {/* Heading */}
          <h2
            className="font-extrabold mb-6 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}
          >
            <span className="text-green-600">What </span>
            <span className="text-green-900">We Do</span>
          </h2>

          {/* Description Paragraphs */}
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 text-justify">
            We pride ourselves on orchestrating award-winning, bespoke events
            that place us among the foremost event planning firms in the nation.
            As your dedicated event partner, we offer a comprehensive,
            end-to-end planning experience, becoming your trusted confidant for
            life's most significant occasions.
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 text-justify">
            Every event begins with a blank canvas—meticulously conceptualized
            and tailored to your unique vision. Our team is committed to
            delivering uncompromising excellence, offering round-the-clock
            support to ensure flawless execution at every stage.
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 text-justify">
            At the heart of our work lies a singular mission: to transform your
            vision into an unforgettable reality, making your aspirations the
            blueprint of every experience we craft.
          </p>

          {/* Green Value Card */}
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{
              background: "linear-gradient(145deg, #7cb518 0%, #5a8f00 100%)",
            }}
          >
            {/* Two feature columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {/* Client-Centric */}
              <div className="flex flex-col gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.25)" }}
                >
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-base leading-snug">
                  Client-Centric Approach
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  We prioritize your vision, needs, and satisfaction at every
                  step of the event journey.
                </p>
              </div>

              {/* Innovation */}
              <div className="flex flex-col gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.25)" }}
                >
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-base leading-snug">
                  Innovation And Creativity
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  We bring fresh ideas and unique concepts to life, making every
                  event stand out.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/20 mb-6" />

            {/* Progress Bars */}
            <div className="flex flex-col gap-5">
              {/* Innovation Events */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-bold text-sm">
                    Innovation Events
                  </span>
                  <span className="text-white font-bold text-sm">90%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/30 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "90%",
                      background: "rgba(255,255,255,0.9)",
                    }}
                  />
                </div>
              </div>

              {/* Event Success Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-bold text-sm">
                    Event Success Rate
                  </span>
                  <span className="text-white font-bold text-sm">98%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/30 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "98%",
                      background: "rgba(255,255,255,0.9)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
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
