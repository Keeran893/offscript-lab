
const projects = [
  {
    number: '01',
    category: 'AI / INTELLIGENCE',
    title: 'Intelligence, built into business.',
    description:
      'AI-powered tools and intelligent systems designed to make everyday business operations smarter.',
    type: 'AI SOLUTIONS',
    visual: 'AI',
    accent: '#ff652f',
  },
  {
    number: '02',
    category: 'WEB / DIGITAL',
    title: 'Digital experiences that stand out.',
    description:
      'Modern, responsive websites and web applications built around the people who use them.',
    type: 'WEB DEVELOPMENT',
    visual: 'WEB',
    accent: '#d8d2c8',
  },
  {
    number: '03',
    category: 'SOFTWARE / ENGINEERING',
    title: 'Ideas engineered into reality.',
    description:
      'Purpose-built software and applications that solve real problems through thoughtful engineering.',
    type: 'CUSTOM SOFTWARE',
    visual: 'DEV',
    accent: '#ff652f',
  },
];

export default function Portfolio() {
  return (
    <section
      id="work"
      className="bg-neutral-900 text-white px-6 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-brand-600" />
              <span className="text-brand-500 text-xs font-bold tracking-[0.25em] uppercase">
                Selected Work
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
              Ideas in motion.
              <br />
              <span className="text-brand-600">Built to matter.</span>
            </h2>
          </div>

          <p className="max-w-md text-gray-400 text-lg leading-relaxed">
            Every project starts with a question.
            We turn ambitious ideas into thoughtful digital solutions.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article
              key={project.number}
              className={`group ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              {/* Visual area */}
              <div className="relative min-h-[280px] md:min-h-[350px] overflow-hidden bg-[#202124] border border-white/10 flex items-center justify-center">

                <div
                  className="absolute w-64 h-64 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: project.accent }}
                />

                <div className="relative z-10 text-center">
                  <span
                    className="block text-8xl md:text-9xl font-black tracking-tighter transition-transform duration-500 group-hover:scale-110"
                    style={{ color: project.accent }}
                  >
                    {project.visual}
                  </span>

                  <span className="block mt-3 text-xs tracking-[0.4em] text-gray-400">
                    {project.type}
                  </span>
                </div>

                <span className="absolute top-6 left-6 text-xs text-gray-500">
                  / {project.number}
                </span>

                <span className="absolute bottom-6 right-6 text-3xl text-brand-500 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform">
                  ↗
                </span>
              </div>

              {/* Project information */}
              <div className="pt-6">
                <span className="text-xs font-bold tracking-[0.2em] text-brand-500">
                  {project.category}
                </span>

                <h3 className="mt-3 text-2xl md:text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 max-w-xl text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                <span className="inline-block mt-4 text-xs text-gray-600 tracking-widest">
                  CONCEPT / SERVICE CATEGORY
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-gray-400">
            Good ideas deserve great execution.
          </p>

          <span className="text-xs font-bold tracking-widest text-gray-500">
            MORE TO COME / 2027
          </span>
        </div>

      </div>
    </section>
  );
}
