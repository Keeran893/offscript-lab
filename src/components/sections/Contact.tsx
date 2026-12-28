
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Web Development',
    message: '',
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Project enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:hello@offscriptlab.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="bg-neutral-900 text-white px-6 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left side */}
          <div>
            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-px bg-brand-600" />
              <span className="text-brand-500 text-xs font-bold tracking-[0.25em] uppercase">
                Start a Conversation
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95]">
              Have an idea?
              <br />
              <span className="text-brand-600">Let's build it.</span>
            </h2>

            <p className="mt-8 text-lg text-gray-400 max-w-md leading-relaxed">
              Tell us what you're imagining. Whether it's a website,
              an AI solution, or something entirely new, we'd love
              to hear about it.
            </p>

            <div className="mt-12">
              <p className="text-xs text-gray-500 tracking-widest uppercase">
                Email us directly
              </p>

              <a
                href="mailto:hello@offscriptlab.com"
                className="inline-block mt-3 text-xl md:text-2xl font-semibold hover:text-brand-500 transition"
              >
                hello@offscriptlab.com ↗
              </a>
              <p className="mt-2 text-xs text-gray-600">
                Replace this placeholder with your actual business email before launch.
              </p>
            </div>
          </div>

          {/* Right side: Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#1b1c1f] border border-white/10 p-7 md:p-10 space-y-6"
          >
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                What do you need?
              </label>

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full bg-[#1b1c1f] border-b border-white/20 py-3 text-white outline-none focus:border-brand-500"
              >
                <option>Web Development</option>
                <option>AI Solutions</option>
                <option>Custom Software</option>
                <option>Automation</option>
                <option>Something Else</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Tell us about your project
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="A little about your idea..."
                rows={4}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-brand-500 resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-full transition"
            >
              Send Project Enquiry ↗
            </button>

            <p className="text-xs text-gray-500">
              This opens your default email application with your enquiry prepared.
            </p>
          </form>

        </div>
      </div>
    </section>
  );
}
