export default function OurServices() {
  const cards = [
    {
      type: "image",
      image:
        "https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/event-management-companies.jpg",
    },
    {
      type: "green",
      title: "Event",
      desc: "Select the event you're celebrating (e.g., Baby Shower, Birthday, Wedding, Anniversary)",
      arrow: true,
    },
    {
      type: "image",
      image:
        "https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/smiling-man-near-festive-tables-looking-at-woman-on-blurred-foreground-banquet-organizers-at-work.jpg",
    },
    {
      type: "white",
      title: "Color",
      desc: "Choose a color scheme or theme that matches your occasion",
      arrow: true,
    },
    {
      type: "white",
      title: "Team Offsites & Retreats",
      desc: "Pick what goes inside (Candies, Chocolates, Keepsakes, Return Gifts, etc.)",
      arrow: true,
    },
    {
      type: "image",
      image:
        "https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/smiling-man-near-festive-tables-looking-at-woman-on-blurred-foreground-banquet-organizers-at-work.jpg",
    },
    {
      type: "green",
      title: "Select Quantity",
      desc: "Tell us how many you need",
      arrow: true,
    },
    {
      type: "image",
      image:
        "https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/romantic-and-elegant-organized-event-rustic-style-restaurant-.jpg",
    },
  ];

  return (
    <section className="relative w-full bg-gray-50 overflow-hidden py-14 px-4 md:px-10 lg:px-16">
      {/* Light green blob top-left */}
      <div
        className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #d4edaa 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top heading row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-base">⊙</span>
              <span className="text-green-700 text-xs font-bold tracking-widest uppercase">
                OUR SERVICES
              </span>
            </div>
            <h2
              className="font-extrabold text-green-600 leading-tight"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                maxWidth: "520px",
              }}
            >
              Create Your Perfect Party Favor In 4 Easy Steps
            </h2>
          </div>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-xs lg:text-right">
            Follow the simple steps below to customize your party favors just
            the way you like them.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cards.map((card, idx) => {
            if (card.type === "image") {
              return (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden"
                  style={{ minHeight: "220px" }}
                >
                  <img
                    src={card.image}
                    alt="Event"
                    className="w-full h-full object-cover"
                    style={{ minHeight: "220px", maxHeight: "240px" }}
                  />
                </div>
              );
            }

            if (card.type === "green") {
              return (
                <div
                  key={idx}
                  className="relative rounded-2xl flex flex-col justify-end p-5"
                  style={{
                    background:
                      "linear-gradient(145deg, #7cb518 0%, #5a8f00 100%)",
                    minHeight: "220px",
                  }}
                >
                  {/* Arrow top-right */}
                  {card.arrow && (
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M17 7H7M17 7v10"
                        />
                      </svg>
                    </div>
                  )}
                  <div>
                    <h3 className="text-white font-bold text-base mb-2">
                      {card.title}
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            }

            // white card
            return (
              <div
                key={idx}
                className="relative rounded-2xl bg-white flex flex-col justify-end p-5 shadow-sm"
                style={{ minHeight: "220px" }}
              >
                {/* Green blob top-right corner */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-30 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at top right, #b5e853 0%, transparent 70%)",
                  }}
                />
                {/* Arrow top-right */}
                {card.arrow && (
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center z-10">
                    <svg
                      className="w-4 h-4 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H7M17 7v10"
                      />
                    </svg>
                  </div>
                )}
                <div className="relative z-10">
                  <h3 className="text-gray-900 font-bold text-base mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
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
