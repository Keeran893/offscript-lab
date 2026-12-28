
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-neutral-900 px-6 py-24 md:py-32"
    >
      {/* Background details */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Main Message */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-px bg-brand-600" />
              <span className="text-brand-500 text-xs font-bold tracking-[0.25em] uppercase">
                Independent Digital Innovation Studio
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] text-neutral-50">
              We don't
              <br />
              follow the
              <br />
              <span className="text-brand-600">script.</span>
            </h1>

            <p className="mt-8 max-w-lg text-lg md:text-xl leading-relaxed text-gray-400">
              We imagine, engineer, and build intelligent digital solutions
              for businesses ready to think beyond the ordinary.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#work"
                className="inline-flex items-center gap-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-7 py-4 rounded-full transition-all"
              >
                Explore Our Work <span>↗</span>
              </a>

              <a
                href="#about"
                className="text-sm font-semibold text-neutral-50 border-b border-gray-500 pb-1 hover:border-brand-500 hover:text-brand-500 transition"
              >
                Discover OFFSCRIPT
              </a>
            </div>
          </div>

          {/* Right: Experimental Visual */}
          <div className="relative min-h-[400px] md:min-h-[500px] flex items-center justify-center">

            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-white/10" />

            <div className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full border border-brand-600/30" />

            <div className="absolute w-64 h-64 md:w-80 md:h-80 bg-brand-600/10 blur-3xl rounded-full" />

            <div className="relative z-10 -rotate-6 border border-white/20 bg-[#202124] p-8 md:p-12 shadow-2xl">
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase">
                Think different.
              </p>

              <h2 className="mt-5 text-5xl md:text-7xl font-black text-white leading-none">
                IDEAS
                <br />
                <span className="text-brand-600">INTO</span>
                <br />
                IMPACT.
              </h2>

              <div className="mt-8 flex justify-between items-center border-t border-white/20 pt-5">
                <span className="text-xs text-gray-400">OFFSCRIPT LAB</span>
                <span className="text-brand-500 text-2xl">↗</span>
              </div>
            </div>

            <div className="absolute top-10 right-4 md:right-12 bg-brand-600 text-white text-xs font-bold px-4 py-3 rotate-6">
              THINK
              <br />
              BEYOND.
            </div>

            <div className="absolute bottom-8 left-0 text-xs tracking-widest text-gray-500">
              01 / IMAGINE. ENGINEER. BUILD.
            </div>
          </div>
        </div>

        {/* Services strip */}
        <div className="mt-24 border-t border-white/10 pt-8">
          <div className="flex flex-wrap justify-between gap-6 text-sm font-medium text-gray-400">
            <span>✳ AI SOLUTIONS</span>
            <span>⌘ CUSTOM SOFTWARE</span>
            <span>↗ WEB DEVELOPMENT</span>
            <span>✦ AUTOMATION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
