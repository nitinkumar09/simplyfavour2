export default function WhyChooseUs() {
  return (
    <section className="relative w-full bg-white overflow-hidden py-14 px-4 md:px-10 lg:px-16">
      {/* Subtle pink gradient bottom-right */}
      <div
        className="absolute bottom-0 right-0 w-72 h-72 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        {/* LEFT: Overlapping image + feature card */}
        <div
          className="w-full lg:w-[50%] relative flex-shrink-0"
          style={{ minHeight: "560px" }}
        >
          {/* Top Image */}
          <div
            className="relative z-10 w-full rounded-2xl overflow-hidden shadow-md"
            style={{ height: "320px" }}
          >
            <img
              src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/portrait-of-mature-business-woman-small-business-owner-organizing-events-parties-weddings-768x512.jpg"
              alt="Business Woman Event Planner"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Feature Card — overlapping bottom of image */}
          <div className="relative z-20 mx-4 md:mx-8 -mt-16 rounded-2xl bg-white shadow-xl px-6 py-6 flex flex-col gap-0">
            {/* Proven Expertise */}
            <div className="flex items-start gap-4 pb-5">
              {/* Green blob checkmark */}
              <div
                className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center mt-1"
                style={{
                  background:
                    "linear-gradient(145deg, #d4edaa 0%, #b5e853 100%)",
                }}
              >
                <svg
                  className="w-5 h-5 text-green-700"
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
              <div className="flex flex-col gap-1">
                <h3 className="text-gray-900 font-bold text-base">
                  Proven Expertise
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Backed by years of experience in delivering flawless events
                  across industries.
                </p>
              </div>
            </div>

            {/* Dashed divider */}
            <div className="w-full border-t border-dashed border-gray-200 mb-5" />

            {/* End-To-End Solutions */}
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center mt-1"
                style={{
                  background:
                    "linear-gradient(145deg, #d4edaa 0%, #b5e853 100%)",
                }}
              >
                <svg
                  className="w-5 h-5 text-green-700"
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
              <div className="flex flex-col gap-1">
                <h3 className="text-gray-900 font-bold text-base">
                  End-To-End Solutions
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  From planning to execution, we handle every detail with
                  precision and care.
                </p>
              </div>
            </div>

            {/* Green gradient blob inside card bottom-right */}
            <div
              className="absolute bottom-0 right-0 w-40 h-40 rounded-2xl opacity-25 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at bottom right, #b5e853 0%, transparent 70%)",
              }}
            />
          </div>
        </div>

        {/* RIGHT: Text + image */}
        <div className="w-full lg:w-[50%] flex flex-col gap-5">
          {/* Tag */}
          <div className="flex items-center gap-2">
            <span className="text-green-600 text-base">⊙</span>
            <span className="text-green-700 text-xs font-bold tracking-widest uppercase">
              WHY CHOICE US
            </span>
          </div>

          {/* Heading */}
          <h2
            className="font-extrabold text-green-700 leading-tight"
            style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}
          >
            Highlighting Reasons To <br />
            Select Our Services
          </h2>

          {/* Description */}
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            Discover the key reasons why choosing our services ensures event
            success with confidence.
          </p>

          {/* Bottom Image */}
          <div className="w-full rounded-2xl overflow-hidden shadow-md mt-2">
            <img
              src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/event-organizer-with-clipboard-pointing-at-table-with-festive-setting-near-woman-in-banquet-hall-1024x682.jpg"
              alt="Event Organizer Banquet"
              className="w-full h-64 md:h-72 object-cover"
            />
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
