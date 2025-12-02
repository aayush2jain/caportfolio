"use client";

import { useState } from "react";
import caimage from "../public/ca-img.jpg";
import Image from "next/image";
export default function Home() {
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
    <div className="">
      {/* Navbar */}
      <header className="sticky top-0 z-20 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-slate-900">
              CA
            </div>
            <span className="font-semibold tracking-tight">CA Raj Sharma</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#hero" className="hover:text-emerald-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-emerald-400 transition">
              About
            </a>
            <a href="#services" className="hover:text-emerald-400 transition">
              Services
            </a>
            <a href="#experience" className="hover:text-emerald-400 transition">
              Experience
            </a>
            <a href="#testimonials" className="hover:text-emerald-400 transition">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-emerald-400 transition">
              Contact
            </a>
          </div>
          <a
            href="#contact"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-full bg-emerald-500 text-slate-950 text-sm font-medium hover:bg-emerald-400 transition"
          >
            Book Appointment
          </a>
        </nav>
      </header>

      <main className="px-[14vw] mx-auto px-4 pb-16 pt-10 space-y-24">
        {/* Hero Section */}
        <section id="hero" className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-medium border border-emerald-500/30">
              Chartered Accountant • Tax & Compliance Advisor
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
              Helping Individuals & Businesses{" "}
              <span className="text-emerald-400">
                simplify tax, GST & compliance.
              </span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              I’m a Chartered Accountant based in New Delhi, specializing in
              income tax, GST, and compliance for startups, SMEs and
              professionals. Book a consultation and get your finances structured
              the right way.
            </p>

            <div className="flex flex-wrap  items-center gap-3">
              <a
                href="#contact"
                className="px-4 py-2.5  rounded-xl bg-emerald-500 text-slate-950 text-sm font-medium hover:bg-emerald-400 transition"
              >
                Book a Consultation
              </a>
              <a
                href="#about"
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-sm hover:border-emerald-400 hover:text-emerald-300 transition"
              >
                View Profile
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400">
              <div>
                <div className="font-semibold text-slate-100">5+ Years</div>
                Experience
              </div>
              <div>
                <div className="font-semibold text-slate-100">120+ Clients</div>
                Individuals & Businesses
              </div>
              <div>
                <div className="font-semibold text-slate-100">PAN India</div>
                Remote support available
              </div>
            </div>
          </div>

         {/* Hero Card */}
<div className="md:justify-self-end">
  <div className=" rounded-3xl p-6 sm:p-8 flex flex-col items-center">
    <Image
      src={caimage}
      alt="Aman Jain"
      width={1000}
      height={1000}
      className="w-24 h-24 sm:w-80 sm:h-80 rounded-full shadow-2xl shadow-emerald-500/10  object-cover "
    />
    <p className="mt-4 text-lg sm:text-xl font-semibold text-slate-100">
      Ca Aman Jain
    </p>
    <p className="text-xs sm:text-sm text-slate-400">
      Chartered Accountant • Tax & Compliance Advisor
    </p>
  </div>
</div>

        </section>

       {/* About Section */}
<section id="about" className="space-y-6">
  <h2 className="text-2xl font-semibold flex items-center gap-2">
    <span className="w-1.5 h-6 rounded-full bg-emerald-400"></span>
    About
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    {/* LEFT — Description (takes 2 columns on desktop) */}
    <div className="md:col-span-1 space-y-4 text-sm sm:text-base text-slate-300">
      <p>
        I’m a practicing Chartered Accountant with over 5 years of
        experience helping salaried individuals, small businesses, and
        startups with tax planning, GST, and financial compliance.
      </p>
      <p>
        My approach is simple: explain complex tax and compliance topics
        in plain language, keep you fully compliant, and optimize your
        tax outgo as much as possible within the law.
      </p>
      <p>
        Whether you’re filing your first return, structuring your
        startup, or managing multi-state GST, I work with you as a
        long-term financial partner, not just a once-a-year tax filer.
      </p>
    </div>

    {/* RIGHT — About Card (auto aligns perfectly) */}
    <div className="flex justify-center md:justify-end">
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl shadow-emerald-500/10 space-y-4 w-full md:w-[90%]">
        
        {/* Top — Image + Name */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-400 flex items-center justify-center text-2xl font-bold text-slate-950">
            R
          </div>
          <div>
            <h2 className="font-semibold text-lg">CA Raj Sharma</h2>
            <p className="text-xs text-slate-400">
              B.Com, FCA • Practicing Chartered Accountant
            </p>
          </div>
        </div>

        {/* Middle — Services + Contact */}
        <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
            <p className="font-medium text-slate-200">Core Services</p>
            <ul className="mt-1 text-slate-400 space-y-0.5">
              <li>• Income Tax Filing</li>
              <li>• GST Returns</li>
              <li>• Startup Compliance</li>
            </ul>
          </div>
          <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
            <p className="font-medium text-slate-200">Contact</p>
            <p className="mt-1 text-slate-400">📞 +91-98765-43210</p>
            <p className="text-slate-400 truncate">
              ✉️ rajsharma.ca@example.com
            </p>
            <a
              href="https://linkedin.com/in/your-linkedin"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 text-xs hover:underline"
            >
              🔗 View LinkedIn Profile
            </a>
          </div>
        </div>

        {/* Bottom — Quote */}
        <p className="text-[11px] text-slate-500">
          “Transparent, timely, and reliable advisory for individuals,
          startups, and growing businesses.”
        </p>
      </div>
    </div>

  </div>
</section>
{/* Services Section */}
<section id="services" className="space-y-6 mt-4">
  <h2 className="text-2xl font-semibold flex items-center gap-2">
    <span className="w-1.5 h-6 rounded-full bg-emerald-400"></span>
    Services
  </h2>

  <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
    I work with individuals, salaried professionals, small businesses, and startups
    to manage their tax, GST, and compliance end-to-end. Here are some of the key
    services I offer:
  </p>

  <div className="grid md:grid-cols-2 gap-5">
    {/* Card 1 */}
    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
      <h3 className="text-lg font-semibold text-slate-100">
        Income Tax &amp; ITR Filing
      </h3>
      <p className="mt-2 text-sm text-slate-300">
        End-to-end ITR filing for salaried individuals, freelancers, and business owners
        with proper planning to avoid notices and penalties.
      </p>
      <ul className="mt-3 text-sm text-slate-300 space-y-1 list-disc list-inside">
        <li>Salaried &amp; multiple income sources</li>
        <li>Capital gains &amp; investments</li>
        <li>Freelancer / professional income</li>
      </ul>
      <p className="mt-3 text-xs text-emerald-300">
        Starting from ₹<span className="font-semibold">999</span>*
      </p>
    </div>

    {/* Card 2 */}
    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
      <h3 className="text-lg font-semibold text-slate-100">
        GST Registration &amp; Compliance
      </h3>
      <p className="mt-2 text-sm text-slate-300">
        Complete GST support from registration to monthly/quarterly returns and
        annual filings for businesses of all sizes.
      </p>
      <ul className="mt-3 text-sm text-slate-300 space-y-1 list-disc list-inside">
        <li>New GST registration</li>
        <li>GSTR-1, 3B &amp; annual returns</li>
        <li>Input tax credit review</li>
      </ul>
      <p className="mt-3 text-xs text-emerald-300">
        Monthly retainers available for regular filings
      </p>
    </div>

    {/* Card 3 */}
    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
      <h3 className="text-lg font-semibold text-slate-100">
        Business Setup &amp; ROC Filings
      </h3>
      <p className="mt-2 text-sm text-slate-300">
        Helping you choose the right structure and stay compliant with MCA and
        other regulatory bodies.
      </p>
      <ul className="mt-3 text-sm text-slate-300 space-y-1 list-disc list-inside">
        <li>Proprietorship, Partnership, LLP, Pvt Ltd</li>
        <li>MCA / ROC annual filings</li>
        <li>Startup &amp; MSME registrations</li>
      </ul>
      <p className="mt-3 text-xs text-emerald-300">
        Ideal for new &amp; growing startups
      </p>
    </div>

    {/* Card 4 */}
    <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
      <h3 className="text-lg font-semibold text-slate-100">
        Tax Planning &amp; Advisory
      </h3>
      <p className="mt-2 text-sm text-slate-300">
        Strategic tax planning to legally reduce tax liability and align your
        finances with long-term goals.
      </p>
      <ul className="mt-3 text-sm text-slate-300 space-y-1 list-disc list-inside">
        <li>Year-round tax planning</li>
        <li>Investment &amp; deduction strategy (80C, etc.)</li>
        <li>Advisory for NRIs &amp; multiple income sources</li>
      </ul>
      <p className="mt-3 text-xs text-emerald-300">
        Available as one-time or ongoing advisory
      </p>
    </div>
  </div>

  <p className="text-[11px] text-slate-500">
    *Pricing is indicative and may vary based on case complexity. For an exact quote,
    please use the contact form to share your details.
  </p>
</section>


        {/* Experience Section */}
        <section id="experience" className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <span className="w-1.5 h-6 rounded-full bg-emerald-400"></span>
            Experience
          </h2>

          <div className="space-y-4">
            <div className="grid md:grid-cols-[1fr,2fr] gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <p className="text-sm font-semibold text-emerald-300">
                  Independent Practice
                </p>
                <p className="text-sm text-slate-300">
                  Practicing Chartered Accountant
                </p>
                <p className="text-xs text-slate-500">
                  2021 – Present • New Delhi
                </p>
              </div>
              <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  Managing end-to-end tax compliance for 80+ individual and
                  business clients.
                </li>
                <li>
                  Handling GST registration, monthly/quarterly returns, and
                  annual filing.
                </li>
                <li>
                  Consulting startups on incorporation, funding structure, and
                  ROC filings.
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-[1fr,2fr] gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <p className="text-sm font-semibold text-emerald-300">
                  XYZ &amp; Co., Chartered Accountants
                </p>
                <p className="text-sm text-slate-300">Senior Article Assistant</p>
                <p className="text-xs text-slate-500">
                  2018 – 2021 • New Delhi
                </p>
              </div>
              <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  Assisted in statutory audit and tax audit of SMEs across
                  trading, manufacturing, and service sectors.
                </li>
                <li>
                  Worked on direct and indirect tax assessments and departmental
                  representations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <span className="w-1.5 h-6 rounded-full bg-emerald-400"></span>
            Testimonials
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <article className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm">
              <p className="text-slate-300">
                “Raj has been handling my personal tax filings for 3 years now.
                He explains everything clearly and ensures I never miss
                deadlines.”
              </p>
              <p className="mt-3 text-xs text-slate-400 font-medium">
                Rahul Verma • Software Engineer
              </p>
            </article>

            <article className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm">
              <p className="text-slate-300">
                “We incorporated our startup and set up GST with Raj&apos;s
                help. The process was smooth and fully guided end-to-end.”
              </p>
              <p className="mt-3 text-xs text-slate-400 font-medium">
                Priya &amp; Co. • D2C Brand
              </p>
            </article>

            <article className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm">
              <p className="text-slate-300">
                “From GST to routine compliance, Raj is our go-to CA. Highly
                recommended for small business owners.”
              </p>
              <p className="mt-3 text-xs text-slate-400 font-medium">
                Sharma Traders • Small Business
              </p>
            </article>
          </div>
        </section>

        {/* Contact / Appointment Section */}
        <section id="contact" className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <span className="w-1.5 h-6 rounded-full bg-emerald-400"></span>
            Contact &amp; Appointment
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-4 text-sm sm:text-base">
              <p className="text-slate-300">
                Share a few details and I’ll get back within 24 working hours.
                You can also reach me directly via phone, email, or LinkedIn.
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                    Phone
                  </p>
                  <p className="text-sm text-slate-100">+91-98765-43210</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                    Email
                  </p>
                  <p className="text-sm text-slate-100 break-all">
                    rajsharma.ca@example.com
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                    LinkedIn
                  </p>
                  <a
                    href="https://linkedin.com/in/your-linkedin"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-emerald-400 hover:underline"
                  >
                    linkedin.com/in/your-linkedin
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-100">
                ✅ <span className="font-semibold">Note:</span> This is a demo
                portfolio layout. In production, the form can send email, push
                to WhatsApp, or connect to a booking tool.
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800">
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-emerald-400"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-300">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-emerald-400"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-300">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-emerald-400"
                      placeholder="+91-"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-300">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-slate-300">
                    Type of Consultation
                  </label>
                  <select
                    name="service"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-emerald-400"
                  >
                    <option>Income Tax Filing</option>
                    <option>GST &amp; Indirect Tax</option>
                    <option>Business / Startup Registration</option>
                    <option>Tax Planning</option>
                    <option>Other Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-slate-300">
                    Message / Details
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-emerald-400"
                    placeholder="Briefly describe your requirement"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-medium hover:bg-emerald-400 transition"
                >
                  Send Message &amp; Request Appointment
                </button>

                {formStatus && (
                  <p className="text-xs mt-2 text-emerald-300">{formStatus}</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 mt-10">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} CA Raj Sharma • All rights reserved.
          </p>
          <p>
            Built with{" "}
            <span className="text-emerald-400">Next.js, JavaScript</span> &amp;{" "}
            <span className="text-emerald-400">Tailwind CSS</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
