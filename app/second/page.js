"use client";

import { useState } from "react";

export default function Second() {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const values = Object.fromEntries(data.entries());
    console.log("Form submitted:", values);

    setFormStatus(
      "✅ Thank you! Your appointment request has been received (demo). The CA will contact you shortly."
    );
    e.target.reset();
  };

  return (
    <div className="bg-slate-100 text-slate-950">
      {/* Top Bar / Navbar */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-teal-600 flex items-center justify-center font-bold text-white text-sm">
              CA
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-slate-900 text-sm">
                CA Aman Jain
              </p>
              <p className="text-[11px] text-slate-500">
                Tax, GST &amp; Compliance Partner
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-wide text-slate-500">
            <a href="#hero" className="hover:text-teal-600">
              Home
            </a>
            <a href="#about" className="hover:text-teal-600">
              About
            </a>
            <a href="#services" className="hover:text-teal-600">
              Services
            </a>
            <a href="#experience" className="hover:text-teal-600">
              Experience
            </a>
            <a href="#testimonials" className="hover:text-teal-600">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-teal-600">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-full bg-teal-600 text-white text-xs font-semibold tracking-wide shadow-sm hover:bg-teal-500 transition"
          >
            Book a Call
          </a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-20 pt-10 space-y-20">
        {/* HERO */}
        <section
          id="hero"
          className="grid lg:grid-cols-[1.7fr,1.1fr] gap-8 items-stretch"
        >
          {/* Left hero copy */}
          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[11px] text-teal-700 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                Chartered Accountant • New Delhi • Remote PAN India
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
                Structure your taxes,{" "}
                <span className="text-teal-600">simplify compliance</span>, and
                focus on growing your business.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                I help salaried professionals, freelancers, and growing
                businesses handle tax, GST and regulatory compliance without the
                overwhelm—so you stay compliant and in control all year round,
                not just at filing deadlines.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium shadow-sm hover:bg-teal-500 transition"
                >
                  Schedule a 20-min Intro Call
                </a>
                <a
                  href="#services"
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-700 hover:border-teal-400 hover:text-teal-600 transition"
                >
                  View Services &amp; Pricing
                </a>
              </div>
            </div>

            {/* Trust bar */}
            <div className="grid grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-black text-bold uppercase ">
                  Clients Served
                </p>
                <p className="mt-1 text-slate-900 font-semibold text-lg">
                  130+
                </p>
                <p className="text-slate-500 text-[11px]">
                  Individuals &amp; businesses
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-black text-bold uppercase">
                  Experience
                </p>
                <p className="mt-1 text-slate-900 font-semibold text-lg">5+</p>
                <p className="text-slate-500 text-[11px]">Years in practice</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-black text-bold uppercase">
                  Mode
                </p>
                <p className="mt-1 text-slate-900 font-semibold text-lg">100%</p>
                <p className="text-slate-500 text-[11px]">Online-capable</p>
              </div>
            </div>
          </div>

          {/* Right hero profile card */}
          <aside className="flex">
            <div className="bg-gradient-to-b from-teal-50 to-white border border-teal-100 rounded-3xl p-6 w-full shadow-[0_18px_45px_rgba(15,118,110,0.08)] flex flex-col gap-5">
              {/* Profile */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl bg-slate-200 overflow-hidden flex items-center justify-center text-2xl font-bold text-slate-700">
                  {/* Replace with real image later */}
                  AJ
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-slate-900">
                    CA Aman Jain
                  </p>
                  <p className="text-xs text-slate-500">
                    B.Com, FCA • Practicing Chartered Accountant
                  </p>
                  <p className="text-[11px] text-teal-700 font-medium">
                    Tax · GST · Business Compliance
                  </p>
                </div>
              </div>

              {/* Quick details */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl bg-white border border-slate-200 px-3 py-3">
                  <p className="text-[11px] uppercase tracking-wide text-black">
                    Based In
                  </p>
                  <p className="text-sm text-slate-900">New Delhi, India</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Available for PAN India remote consulting.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 px-3 py-3">
                  <p className="text-[11px] uppercase tracking-wide text-black">
                    Core Focus
                  </p>
                  <ul className="mt-1 space-y-0.5 text-[12px] text-slate-700">
                    <li>• ITR for salaried &amp; business</li>
                    <li>• GST &amp; registrations</li>
                    <li>• Startup compliance</li>
                  </ul>
                </div>
              </div>

              {/* Contact snippet */}
              <div className="rounded-2xl bg-white border border-slate-200 px-3 py-3 text-xs space-y-1.5">
                <p className="text-[11px] uppercase tracking-wide text-black">
                  Direct Contact
                </p>
                <p className="text-slate-900">📞 +91-98765-43210</p>
                <p className="text-slate-700 break-all">
                  ✉️ aman.jain.ca@example.com
                </p>
                <a
                  href="https://linkedin.com/in/your-linkedin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-teal-700 text-[12px] font-medium hover:underline mt-1"
                >
                  <span>🔗 LinkedIn profile</span>
                </a>
              </div>

              <p className="text-[11px] text-slate-500">
                “I aim to be the person you call before making a major financial
                or business decision—not after.”
              </p>
            </div>
          </aside>
        </section>

        {/* ABOUT */}
        <section id="about" className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
              About
            </h2>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
              <span>Focused on clarity, transparency, and long-term partnership.</span>
            </div>
          </div>

          <div className="grid md:grid-cols-[1.3fr,1fr] gap-8">
            <div className="space-y-4 text-sm sm:text-base text-slate-700">
              <p>
                I&apos;m a practicing Chartered Accountant working closely with
                salaried professionals, freelancers, and small business owners who
                want someone to “own” their tax and compliance, not just file
                forms once a year.
              </p>
              <p>
                Over the last few years, I&apos;ve helped clients clean up old
                issues, respond to notices, migrate to GST, and structure their
                business better—always with a focus on explaining things in plain
                language and avoiding last-minute panic.
              </p>
              <p>
                If you&apos;re tired of running behind deadlines, confused about
                what applies to you, or worried you might be missing something,
                we&apos;ll work together to set up a simple, repeatable system.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">
                Snapshot of my practice
              </h3>
              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3">
                  <dt className="text-black text-bold uppercase">
                    Typical Clients
                  </dt>
                  <dd className="text-slate-900 mt-1">
                    Salaried, freelancers, early-stage founders, small
                    businesses.
                  </dd>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3">
                  <dt className="text-black text-bold uppercase">
                    Engagement Style
                  </dt>
                  <dd className="text-slate-900 mt-1">
                    WhatsApp + email + scheduled calls, with clear timelines.
                  </dd>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3">
                  <dt className="text-black text-bold uppercase">
                    Communication
                  </dt>
                  <dd className="text-slate-900 mt-1">
                    Plain language, clear action lists, no jargon overload.
                  </dd>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3">
                  <dt className="text-black text-bold uppercase">
                    Availability
                  </dt>
                  <dd className="text-slate-900 mt-1">
                    Weekdays with limited weekend slots during peak seasons.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
            Services
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
            Whether you&apos;re filing your first ITR or managing monthly GST
            and ROC filings, I prefer ongoing, predictable support instead of
            one-time transactions.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            {/* S1 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full w-fit">
                <span>🧾</span> ITR &amp; Personal Tax
              </div>
              <p className="text-sm text-slate-800">
                Filing and planning for salaried individuals, consultants, and
                freelancers.
              </p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                <li>Salaried with multiple Form 16s</li>
                <li>Capital gains &amp; investments</li>
                <li>Freelance / professional income</li>
              </ul>
              <p className="mt-auto text-[11px] text-slate-500">
                Typical range: <span className="font-semibold">₹999–₹2,999</span>,
                depending on complexity.
              </p>
            </div>

            {/* S2 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full w-fit">
                <span>📊</span> GST &amp; Indirect Tax
              </div>
              <p className="text-sm text-slate-800">
                Registration, monthly/quarterly filings, and annual returns with
                ITC review.
              </p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                <li>New GST registration</li>
                <li>GSTR-1, 3B &amp; annual return</li>
                <li>Input tax credit monitoring</li>
              </ul>
              <p className="mt-auto text-[11px] text-slate-500">
                Monthly retainers available for regular filing cycles.
              </p>
            </div>

            {/* S3 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full w-fit">
                <span>🏢</span> Business Setup &amp; Compliance
              </div>
              <p className="text-sm text-slate-800">
                Choosing the right structure and staying on top of ROC and other
                filings.
              </p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                <li>Proprietorship, Partnership, LLP, Pvt Ltd</li>
                <li>ROC annual filings &amp; event-based filings</li>
                <li>Startup, MSME &amp; basic advisory</li>
              </ul>
              <p className="mt-auto text-[11px] text-slate-500">
                Tailored packages for founders &amp; small business owners.
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            For detailed quotes or custom requirements, share your details in
            the contact form below and I&apos;ll respond with options.
          </p>
        </section>

        {/* EXPERIENCE - timeline style */}
<section id="experience" className="space-y-6">
  <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
    Experience
  </h2>

  <div className="relative border-l border-slate-300 pl-6 space-y-10">

    {/* Item 1 */}
    <div className="relative">
      {/* Dot */}
      {/* <div className="w-3 h-3 rounded-full bg-teal-600 absolute -left-[8.5px] top-1" /> */}
      
      <div className="space-y-1">
        <p className="text-xs text-slate-500">2021 – Present</p>
        <p className="text-sm font-semibold text-slate-900">
          Independent Practice • New Delhi
        </p>
        <p className="text-xs text-teal-700 font-medium">
          Practicing Chartered Accountant
        </p>
      </div>

      <ul className="mt-3 text-sm text-slate-700 space-y-1.5 list-disc list-inside">
        <li>
          Handling end-to-end tax and GST compliance for 80+ individual and business clients.
        </li>
        <li>
          Regular advisory for freelancers, consultants, and early-stage founders.
        </li>
        <li>
          Helping small businesses move from unstructured books to clean compliant systems.
        </li>
      </ul>
    </div>

    {/* Item 2 */}
    <div className="relative">
      {/* Dot
      <div className="w-3 h-3 rounded-full bg-slate-400 absolute -left-[8.5px] top-1" /> */}

      <div className="space-y-1">
        <p className="text-xs text-slate-500">2018 – 2021</p>
        <p className="text-sm font-semibold text-slate-900">
          XYZ &amp; Co., Chartered Accountants
        </p>
        <p className="text-xs text-slate-600">
          Article / Senior Article Assistant
        </p>
      </div>

      <ul className="mt-3 text-sm text-slate-700 space-y-1.5 list-disc list-inside">
        <li>
          Worked on statutory and tax audits across manufacturing,
          trading, and service sectors.
        </li>
        <li>
          Assisted in departmental representations and responding to notices.
        </li>
      </ul>
    </div>

  </div>
</section>


        {/* TESTIMONIALS */}
        <section id="testimonials" className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
            Testimonials
          </h2>
          <p className="text-sm text-slate-700 max-w-xl">
            A few words from people I&apos;ve worked with over the years.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm text-sm flex flex-col gap-3">
              <p className="text-slate-700">
                “Aman has handled my personal and family ITRs for multiple years.
                He&apos;s patient with questions and makes sure I understand what
                we&apos;re doing.”
              </p>
              <p className="text-xs text-slate-500 font-medium">
                Rahul Verma • Software Engineer
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm text-sm flex flex-col gap-3">
              <p className="text-slate-700">
                “We got our company incorporated and GST registered through
                Aman. The process was structured, transparent, and faster than
                we expected.”
              </p>
              <p className="text-xs text-slate-500 font-medium">
                Priya &amp; Co. • D2C Brand
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm text-sm flex flex-col gap-3">
              <p className="text-slate-700">
                “From GST to regular filings, Aman is our go-to person. I don&apos;t
                worry about dates or forms anymore.”
              </p>
              <p className="text-xs text-slate-500 font-medium">
                Sharma Traders • Small Business
              </p>
            </article>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
            Contact &amp; Appointment
          </h2>

          <div className="grid md:grid-cols-[1.1fr,1.3fr] gap-8">
            {/* Contact info cards */}
            <div className="space-y-4 text-sm">
              <p className="text-slate-700">
                Share a few details and I&apos;ll get back within 1–2 working
                days with next steps or available time slots. For urgent
                timelines, you can also reach out directly.
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
                  <p className="text-[11px] uppercase tracking-wide text-black">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 text-slate-900 text-sm">
                    +91-98765-43210
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Best time: Mon–Sat, 11am–7pm.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
                  <p className="text-[11px] uppercase tracking-wide text-black">
                    Email
                  </p>
                  <p className="mt-1 text-slate-900 text-sm break-all">
                    aman.jain.ca@example.com
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    For sharing documents or detailed background.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
                <p className="text-[11px] uppercase tracking-wide text-black">
                  LinkedIn
                </p>
                <a
                  href="https://linkedin.com/in/your-linkedin"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-sm text-teal-700 hover:underline"
                >
                  linkedin.com/in/your-linkedin
                </a>
                <p className="mt-1 text-[11px] text-slate-500">
                  I occasionally share updates and simple tax explanations there.
                </p>
              </div>

              <div className="rounded-2xl bg-teal-50 border border-teal-100 p-4 text-xs text-slate-800">
                ✅ <span className="font-semibold text-teal-700">Note:</span> this
                is a demo portfolio. In a production setup, this form can send
                email, push details to WhatsApp, or integrate with a booking
                tool.
              </div>
            </div>

            {/* Contact form */}
            <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-md">
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-700 text-xs font-medium">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-700 text-xs font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-700 text-xs font-medium">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
                      placeholder="+91-"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-700 text-xs font-medium">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>
                <div>
  <label className="block mb-1 text-slate-700 text-xs font-medium">
    Preferred Time Slot
  </label>
  <select
    name="time"
    required
    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
  >
    <option value="">Select a time slot</option>
    <option>10:00 AM – 11:00 AM</option>
    <option>11:00 AM – 12:00 PM</option>
    <option>12:00 PM – 1:00 PM</option>
    <option>2:00 PM – 3:00 PM</option>
    <option>3:00 PM – 4:00 PM</option>
    <option>4:00 PM – 5:00 PM</option>
    <option>5:00 PM – 6:00 PM</option>
    <option>Evening Slot (7:00 PM – 8:00 PM)</option>
  </select>
</div>

                <div>
                  <label className="block mb-1 text-slate-700 text-xs font-medium">
                    Type of Consultation
                  </label>
                  <select
                    name="service"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
                  >
                    <option>Income Tax Filing</option>
                    <option>GST &amp; Indirect Tax</option>
                    <option>Business / Startup Registration</option>
                    <option>Tax Planning</option>
                    <option>Other Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-slate-700 text-xs font-medium">
                    Message / Context
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:outline-none focus:border-teal-500"
                    placeholder="Briefly describe your situation or questions."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-500 transition shadow-sm"
                >
                  Send Details &amp; Request a Slot
                </button>

                {formStatus && (
                  <p className="text-[11px] mt-2 text-teal-700">{formStatus}</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} CA Aman Jain • All rights reserved.
          </p>
          <p>
            Built with <span className="text-teal-700">Next.js</span> &amp;{" "}
            <span className="text-teal-700">Tailwind CSS</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
