
const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0c0e] text-white px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">

        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-16">

          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="text-brand-600 text-3xl font-black">//</span>
              <span className="text-2xl font-black tracking-tight">
                OFFSCRIPT <span className="text-brand-600">LAB.</span>
              </span>
            </a>

            <p className="mt-6 max-w-md text-gray-400 leading-relaxed">
              We imagine, engineer, and build intelligent digital solutions
              for businesses ready to think beyond the ordinary.
            </p>

            <p className="mt-8 text-brand-500 font-semibold">
              We don't follow the script.
            </p>
          </div>

          <div className="md:justify-self-end">
            <h3 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-6">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-12 gap-y-5">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-300 hover:text-brand-500 transition-colors"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-xs tracking-widest text-gray-500 uppercase">
                Get in touch
              </p>

              <a
                href="mailto:hello@offscriptlab.com"
                className="inline-block mt-3 text-lg font-semibold hover:text-brand-500 transition"
              >
                hello@offscriptlab.com
              </a>
            </div>
          </div>

        </div>

        {/* Bottom section */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} OFFSCRIPT LAB. All rights reserved.
          </p>

          <p className="text-xs text-gray-600 tracking-widest">
            IMAGINE. ENGINEER. BUILD.
          </p>
        </div>

      </div>
    </footer>
  );
}
