
export default function About() {
  return (
    <section
      id="about"
      className="bg-[#f4f1ec] text-neutral-900 px-6 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left side */}
          <div>
            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-px bg-brand-600" />
              <span className="text-brand-700 text-xs font-bold tracking-[0.25em] uppercase">
                A Different Perspective
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95]">
              We think
              <br />
              beyond
              <br />
              <span className="text-brand-600">what's next.</span>
            </h2>
          </div>

          {/* Right side */}
          <div>
            <p className="text-2xl md:text-3xl font-semibold leading-relaxed">
              The best solutions don't come from following the usual path.
            </p>

            <p className="mt-8 text-lg text-neutral-500 leading-relaxed">
              OFFSCRIPT LAB is an independent digital innovation studio
              focused on turning ambitious ideas into practical digital
              solutions.
            </p>

            <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
              From intelligent AI applications to custom software,
              websites, and automation, we bring creativity and engineering
              together to solve meaningful problems.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-neutral-300 pt-8">
              <div>
                <span className="text-brand-600 text-3xl font-black">01</span>
                <p className="mt-2 font-semibold">Think differently.</p>
              </div>

              <div>
                <span className="text-brand-600 text-3xl font-black">02</span>
                <p className="mt-2 font-semibold">Build intelligently.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Brand statement */}
        <div className="mt-24 border-y border-neutral-300 py-12">
          <p className="text-center text-3xl md:text-5xl font-black tracking-tight">
            Different by <span className="text-brand-600">design.</span>
            <br />
            Intelligent by <span className="text-brand-600">nature.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
