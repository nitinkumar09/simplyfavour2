export default function LatestProducts() {
  const products = [
    {
      title: "Favor Of The Month",
      price: "$3.00",
    },
    {
      title: "Dinner Party Favor Boxes- 20 Favors",
      price: "$0.00",
    },
    {
      title: "Party Favor Boxes For Birthday Events – 50 Favors",
      price: "$0.00",
    },
    {
      title: "Personalized Wedding Favors Boxes- 150 Favors",
      price: "$0.00",
    },
    {
      title: "Summer Party – 50 Favors",
      price: "$0.00",
    },
    {
      title: "Custom Baby Shower Favor Boxes",
      price: "$0.00",
    },
    {
      title: "Build Your Personalized Favors – Simply Favour",
      price: "$0.00",
    },
  ];

  const IMAGE_URL =
    "https://simplyfavour2.skywalkwebdemo.site/wp-content/uploads/2026/01/Christmas_favor2-1-300x300.png";

  return (
    <section className="relative w-full bg-white py-12 px-4 md:px-8 overflow-hidden">
      {/* Pink gradient blob bottom-right */}
      <div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #fce4ec 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Heading */}
        <h2
          className="text-center font-bold mb-10"
          style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
        >
          <span className="text-green-600">Our Latest </span>
          <span className="text-green-900">Products</span>
        </h2>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Product Image */}
              <div className="w-full bg-gray-50 flex items-center justify-center p-2">
                <img
                  src={IMAGE_URL}
                  alt={product.title}
                  className="w-full h-36 object-cover rounded-xl"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col flex-1 px-4 pt-3 pb-4 gap-1">
                <h3 className="text-gray-900 font-semibold text-sm leading-snug min-h-[40px]">
                  {product.title}
                </h3>
                <p className="text-green-700 font-bold text-sm mt-1">
                  {product.price}
                </p>

                {/* Add to cart */}
                <button
                  className="mt-3 px-4 py-2 rounded-lg text-white text-xs font-semibold transition-all hover:opacity-90 self-start"
                  style={{
                    background: "linear-gradient(135deg, #7cb518, #5a8f00)",
                  }}
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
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
