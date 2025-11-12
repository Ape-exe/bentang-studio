export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* ✅ Blur Gradient Apple Style */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px] opacity-60 bg-gradient-to-b from-[#e5e5e5] to-transparent"></div>
        <div className="absolute bottom-0 right-10 w-[350px] h-[350px] rounded-full blur-[180px] opacity-40 bg-gradient-to-t from-[#cfcfcf] to-transparent"></div>
      </div>

      {/* ✅ Content */}
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-semibold leading-tight tracking-tight">
          Design Beyond Dimension
        </h1>

        <p className="text-gray-600 mt-5 max-w-xl mx-auto text-lg">
          Where spatial emotion meets timeless design precision.
        </p>

        <a
          href="#projects"
          className="mt-8 inline-block px-8 py-3 border border-black text-black rounded-full hover:bg-black hover:text-white transition duration-300"
        >
          View Projects
        </a>
      </div>
    </section>
  );
}
