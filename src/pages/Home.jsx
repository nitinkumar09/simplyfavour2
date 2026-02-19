import { useState } from "react";
import WhySimplyFavour from "./WhySimplyFavour";
import LatestProducts from "./LatestProducts";
import WhatWeDo from "./WhatWeDo";
import OurServices from "./OurServices";
import WhyChooseUs from "./WhyChooseUs";
import CTAAndBlog from "./CTAAndBlog";
import Footer from "./Footer";

const NAV_LINKS = ["HOME", "ABOUT", "PRODUCT BUNDLES", "SERVICES", "CONTACT"];

// ─── HERO SECTION ────────────────────────────────────────────────────────────
function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden font-sans">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2026/01/premium_photo-1683121073242-7bde1375c742-scaled.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Navbar */}
      <nav className="relative z-30 w-full flex items-center justify-between px-6 py-4">
        <div className="flex-shrink-0">
          <img
            src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/Simply_Favours_-_Barb_Logo.png"
            alt="Simply Favour Logo"
            className="h-16 w-16 rounded-full object-cover bg-white"
          />
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className={`text-sm font-semibold tracking-wide transition-colors ${
                link === "HOME"
                  ? "text-red-400 hover:text-red-300"
                  : "text-white hover:text-gray-200"
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#"
            className="px-6 py-3 rounded-full font-bold text-white text-sm shadow-lg"
            style={{ background: "linear-gradient(135deg, #84cc16, #65a30d)" }}
          >
            Booking Now
          </a>
        </div>

        <button
          className="md:hidden text-white z-50"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="relative z-20 md:hidden bg-black/80 flex flex-col items-center gap-6 py-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className={`text-sm font-semibold tracking-wide ${link === "HOME" ? "text-red-400" : "text-white"}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#"
            className="px-6 py-3 rounded-full font-bold text-white text-sm"
            style={{ background: "linear-gradient(135deg, #84cc16, #65a30d)" }}
          >
            Booking Now
          </a>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-between min-h-[calc(100vh-88px)]">
        <div className="flex flex-col justify-center flex-1 px-6 md:px-16 lg:px-20 pt-8 pb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400 text-lg">⊙</span>
            <span className="text-white text-sm font-semibold tracking-widest uppercase opacity-90">
              SPARAUS EVENTS
            </span>
          </div>

          <h1
            className="text-white font-extrabold leading-tight mb-4 max-w-2xl"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              textShadow: "0 2px 16px rgba(0,0,0,0.4)",
            }}
          >
            Celebrate In Style With Simply Favour
          </h1>

          <p
            className="text-white/90 text-base md:text-lg mb-8 max-w-xl"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}
          >
            From Product Launches to Annual Meets – We Deliver Excellence, Every
            Time.
          </p>

          <div>
            <a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-base shadow-xl"
              style={{
                background: "linear-gradient(135deg, #84cc16, #65a30d)",
              }}
            >
              Get Started <span className="text-xl">→</span>
            </a>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative z-10 flex flex-wrap items-center gap-8 md:gap-16 px-6 md:px-16 lg:px-20 pb-8 pt-4">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1">
              <svg
                className="w-6 h-6 text-green-400"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
              </svg>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <span className="text-white font-bold text-sm">
              4.9 Our Ratings
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img
                  key={i}
                  src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/business-woman-using-digital-tablet-with-calendar-planner-and-organizer-to-plan-and-reminder-1024x1536.jpg"
                  alt={`Client ${i}`}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
              ))}
            </div>
            <span className="text-white font-bold text-sm mt-1">
              450+ Clients Trust
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <span className="text-white font-extrabold text-4xl leading-none">
              98%
            </span>
            <span className="text-white font-bold text-sm">Satisfaction</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT SECTION ────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section className="relative w-full bg-white overflow-hidden py-12 px-0">
      {/* Subtle pink gradient top-left background blob */}
      <div
        className="absolute top-0 left-0 w-80 h-80 rounded-full opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch gap-0 px-4 md:px-8">
        {/* LEFT: Big Image */}
        <div className="w-full lg:w-[48%] flex-shrink-0">
          <img
            src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/young-contemporary-businesswoman-with-mobile-phone-organizing-work-in-office.jpg"
            alt="Simply Favour Business Woman"
            className="w-full h-[480px] lg:h-[660px] object-cover"
          />
        </div>

        {/* RIGHT: Content */}
        <div className="w-full lg:w-[52%] flex flex-col justify-start pt-4 lg:pt-6 pl-0 lg:pl-10">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-green-600 text-lg">⊙</span>
            <span className="text-green-700 text-xs font-bold tracking-widest uppercase">
              @ SIMPLY FAVOUR
            </span>
          </div>

          {/* Heading */}
          <h2
            className="font-extrabold leading-tight mb-5 text-green-700"
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)" }}
          >
            "Do Yourself A Favor, Leave <br className="hidden md:block" />
            The Favours To Us!"
          </h2>

          {/* Description */}
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 text-justify">
            @Simply Favour! Here you will find a range of unique gift ideas,
            suitable for family and friends. Here you will find the perfect
            party favor for every event
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 text-justify">
            A collection of our favors with set quantities, based on the type of
            occasion, to make your purchase easier. Add Our bundles make it easy
            to purchase our most popular favors.
          </p>

          {/* Two cards row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Green Trusted Partner card */}
            <div
              className="flex-1 rounded-2xl p-6 flex flex-col gap-3"
              style={{
                background: "linear-gradient(145deg, #7cb518 0%, #5a8f00 100%)",
                minHeight: "180px",
              }}
            >
              <div>
                <svg
                  className="w-7 h-7 text-white opacity-90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </div>
              <h3 className="text-white font-bold text-lg leading-snug">
                Your Trusted Partner
              </h3>
              <p className="text-white/90 text-sm leading-relaxed">
                Your Trusted Partner in Crafting Seamless and Memorable Events.
              </p>
            </div>

            {/* Right image */}
            <div
              className="flex-1 rounded-2xl overflow-hidden"
              style={{ minHeight: "180px" }}
            >
              <img
                src="https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2025/07/25-1024x694.jpg"
                alt="Conference Event"
                className="w-full h-full object-cover"
                style={{ minHeight: "180px" }}
              />
            </div>
          </div>

          {/* Checkmarks */}
          <ul className="flex flex-col gap-3 mb-7">
            <li className="flex items-start gap-3 text-gray-800 text-sm md:text-base">
              <span className="text-green-600 font-bold text-lg mt-0.5">✔</span>
              <span>
                Expertly managed from concept to execution for stress-free
                experiences.
              </span>
            </li>
            <li className="flex items-start gap-3 text-gray-800 text-sm md:text-base">
              <span className="text-green-600 font-bold text-lg mt-0.5">✔</span>
              <span>
                Customized event solutions tailored to your brand and audience.
              </span>
            </li>
          </ul>

          {/* Learn More Button */}
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-sm shadow-lg hover:opacity-90 transition-all"
              style={{
                background: "linear-gradient(135deg, #7cb518, #5a8f00)",
              }}
            >
              → Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── RIGHT SOCIAL SIDEBAR (shared) ────────────────────────────────────────────
function SocialSidebar() {
  return (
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
        className="flex items-center justify-center w-10 h-10"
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
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}

// ─── FULL PAGE ────────────────────────────────────────────────────────────────
export default function SimplyFavourFullPage() {
  return (
    <div className="relative">
      <HeroSection />
      <AboutSection />
      <WhySimplyFavour />
      <LatestProducts />
      <WhatWeDo />
      <OurServices />
      <WhyChooseUs />
      <CTAAndBlog />
      <Footer />
      <SocialSidebar />
    </div>
  );
}
