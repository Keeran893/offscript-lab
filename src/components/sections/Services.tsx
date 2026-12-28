
const services = [
  {
    number: '01',
    title: 'AI Solutions',
    description:
      'Bring intelligence into your business with AI-powered tools, smart applications, and practical machine learning solutions.',
    tag: 'INTELLIGENCE',
    symbol: '✳',
  },
  {
    number: '02',
    title: 'Custom Software',
    description:
      'Turn complex ideas into powerful software, tailored applications, and digital products built around your needs.',
    tag: 'ENGINEERING',
    symbol: '⌘',
  },
  {
    number: '03',
    title: 'Web Development',
    description:
      'Create memorable digital experiences with modern, responsive websites and high-performance web applications.',
    tag: 'DIGITAL EXPERIENCES',
    symbol: '↗',
  },
  {
    number: '04',
    title: 'Automation',
    description:
      'Eliminate repetitive work, connect your tools, and build smarter workflows that save time and effort.',
    tag: 'EFFICIENCY',
    symbol: '⟳',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#f4f1ec] text-neutral-900 px-6 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">

          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-brand-600" />
              <span className="text-brand-700 text-xs font-bold tracking-[0.25em] uppercase">
                What We Do
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
              Not just services.
              <br />
              <span className="text-brand-600">New possibilities.</span>
            </h2>
          </div>

          <p className="max-w-md text-neutral-500 text-lg leading-relaxed">
            We combine creative thinking and technical expertise
            to build digital solutions that move businesses forward.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service) => (
            <div
              key={service.number}
              className="group relative bg-white border border-neutral-100 p-8 md:p-10 min-h-[300px] flex flex-col justify-between hover:bg-neutral-900 hover:text-white transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-bold text-brand-600">
                  / {service.number}
                </span>

                <span className="text-4xl text-brand-600">
                  {service.symbol}
                </span>
              </div>

              <div className="mt-12">
                <span className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 group-hover:text-brand-500">
                  {service.tag}
                </span>

                <h3 className="mt-3 text-2xl md:text-3xl font-black">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-md text-neutral-500 group-hover:text-neutral-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute bottom-8 right-8 text-brand-600 text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                ↗
              </div>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-12 flex flex-col md:flex-row justify-between gap-4 border-t border-neutral-200 pt-8">
          <p className="font-semibold text-neutral-700">
            One studio. Multiple ways to build what's next.
          </p>

          <span className="text-xs font-bold tracking-widest text-neutral-400">
            THINK / CREATE / ENGINEER
          </span>
        </div>

      </div>
    </section>
  );
}
