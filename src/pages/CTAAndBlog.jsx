export default function CTAAndBlog() {
  return (
    <div className="relative w-full bg-white">
      {/* ── SECTION 1: CTA BANNER ─────────────────────────────────── */}
      <div
        className="relative w-full overflow-hidden"
        style={{ minHeight: "320px" }}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/young-contemporary-businesswoman-with-mobile-phone-organizing-work-in-office.jpg')",
          }}
        >
          {/* Very light dark overlay */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* CTA Content — right-center aligned */}
        <div className="relative z-10 flex items-center justify-end px-6 md:px-16 lg:px-24 py-12 min-h-[320px]">
          <div
            className="rounded-2xl p-7 md:p-9 max-w-sm md:max-w-md w-full"
            style={{
              background:
                "linear-gradient(145deg, #7cb518cc 0%, #5a8f00dd 100%)",
              backdropFilter: "blur(4px)",
            }}
          >
            <h2
              className="text-white font-extrabold leading-tight mb-4"
              style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)" }}
            >
              Turn Your Vision Into An Unforgettable Event Experience.
            </h2>
            <p className="text-white/90 text-sm leading-relaxed mb-6 text-justify">
              We bring your ideas to life with creativity, precision, and
              passion.From intimate gatherings to grand celebrations, we make
              every moment count.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/60 text-white text-sm font-semibold hover:bg-white/20 transition-all"
            >
              Lets Talk Now →
            </a>
          </div>
        </div>
      </div>

      {/* ── SECTION 2: BLOG ────────────────────────────────────────── */}
      <div className="relative w-full bg-white py-14 px-4 md:px-10 lg:px-16 overflow-hidden">
        {/* Subtle pink gradient bottom-right */}
        <div
          className="absolute bottom-0 right-0 w-72 h-72 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Top row: heading + button */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              {/* Tag */}
              <div className="flex items-center gap-2">
                <span className="text-green-600 text-base">⊙</span>
                <span className="text-green-700 text-xs font-bold tracking-widest uppercase">
                  INSIGHTS &amp; INSPIRATION
                </span>
              </div>
              {/* Heading */}
              <h2
                className="font-extrabold text-green-600 leading-tight"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                  maxWidth: "520px",
                }}
              >
                Lets Discover Our Blog <br />
                Post And News Content.
              </h2>
            </div>

            {/* Discover Blog button */}
            <div className="sm:pt-10">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-bold shadow-md hover:opacity-90 transition-all whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg, #7cb518, #5a8f00)",
                }}
              >
                Discover Blog →
              </a>
            </div>
          </div>

          {/* Blog Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Blog Card 1 */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              {/* Category badge */}
              <div className="px-5 pt-5">
                <span
                  className="inline-block px-3 py-1 rounded-full text-white text-xs font-bold"
                  style={{
                    background: "linear-gradient(135deg, #7cb518, #5a8f00)",
                  }}
                >
                  UNCATEGORIZED
                </span>
              </div>
              <div className="px-5 pt-3 pb-5 flex flex-col flex-1 gap-3">
                <h3 className="text-gray-900 font-bold text-base">
                  Hello World!
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">
                  Welcome to WordPress. This is your first post. Edit or delete
                  it, then start writing!
                </p>
                <a
                  href="#"
                  className="text-green-600 font-semibold text-sm hover:text-green-800 transition-colors"
                >
                  Read More→
                </a>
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
    </div>
  );
}
