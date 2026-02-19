export default function Footer() {
  return (
    <footer
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, #7cb518 0%, #6aaa00 50%, #5a8f00 100%)",
      }}
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Brand Info */}
          <div className="flex flex-col gap-5">
            <h3 className="text-white font-extrabold text-xl">Simply Favour</h3>
            <p className="text-white/90 text-sm leading-relaxed">
              Operating Across Premier Global Destinations" India – Gurgaon |
              Canada – Ontario | UAE – Bur Dubai
            </p>
            <div className="flex flex-col gap-3 mt-1">
              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-white/50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-white/90 text-sm">
                  info@simplyfavour.com
                </span>
              </div>
              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-white/50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-white/90 text-sm">+1 480-250-6719</span>
              </div>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-extrabold text-xl">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {[
                "Home",
                "About Us",
                "Portfolio",
                "Our Services",
                "Contact Us",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/90 text-sm hover:text-white transition-colors hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Follow Us */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-extrabold text-xl">Follow Us</h3>
            <div className="flex items-center gap-3 flex-wrap">
              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              {/* Pinterest */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 4 — Newsletter */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-extrabold text-xl">
              Subscribe Our Newslater
            </h3>
            <p className="text-white/90 text-sm leading-relaxed">
              Get Our Latest Update &amp; New Offers Sales Discount
            </p>
            <div className="flex flex-col gap-3 mt-1">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-700 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-white/60"
              />
              <button
                className="px-6 py-3 rounded-full font-bold text-green-800 text-sm shadow-md hover:opacity-90 transition-all self-start"
                style={{
                  background: "linear-gradient(135deg, #d4edaa, #b5e853)",
                }}
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dashed Divider */}
      <div
        className="w-full mx-auto px-6 md:px-10 lg:px-16"
        style={{
          borderTop: "1px dashed rgba(255,255,255,0.4)",
        }}
      />

      {/* Copyright Bar */}
      <div className="py-5 px-4 text-center">
        <p className="text-white/80 text-xs md:text-sm font-medium tracking-wide">
          COPYRIGHT © 2025 | SIMPLY FAVOUR | WEBSITE DESIGNED BY | SKYWALK
          DIGITAL PVT LTD
        </p>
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
    </footer>
  );
}
