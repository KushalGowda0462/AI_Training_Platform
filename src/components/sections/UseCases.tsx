"use client";

import { useState } from "react";
import DemoRequestModal from "@/components/DemoRequestModal";
import { askAurilearn } from "@/components/ChatWidget";

/** From the client's "Aurilearn AI · Top Use Cases" sheet. */
const USE_CASES = [
  {
    audience: "Internal teams",
    title: "A one on one personalized mentor for your internal teams",
    body: "Provide your internal teams with a one on one personalized, highly intelligent, active and interactive mentor that easily scales and can track by class with metrics that matter.",
    ask: "How would Aurilearn help onboard 200 new engineers?",
  },
  {
    audience: "Partners",
    title: "Train your whole partner ecosystem at scale",
    body: "Train your whole partner ecosystem at scale in a short amount of time. Quickly customize the training as required by country, by vertical market, by customer, by partner. Ensure they have the skills to position your solutions, services and products from both sales and technical points of view.",
    ask: "How would a banking partner in Singapore learn our product?",
  },
  {
    audience: "Customers",
    title: "Customer training for satisfaction and repeat sales",
    body: "Through Aurilearn delivered training, customers can properly architect, deploy, use and troubleshoot from the outset, leading to increased customer satisfaction and to more repeat sales faster.",
    ask: "How can we cut support tickets from new customers?",
  },
  {
    audience: "Key accounts",
    title: "Highly customized training in days, not weeks or months",
    body: "Create highly customized training in days, not weeks or months, for each individual customer, resulting in much higher customer capability and, as a result, customer satisfaction.",
    ask: "Build a training plan for a bank rolling out to 500 staff.",
  },
  {
    audience: "Content",
    title: "Transform static content into active, personalized learning",
    body: "Transform your static and passive content to active, interactive and personalized content in minutes vs. weeks. From there it's delivered by a highly intelligent one on one mentor that adjusts to the learning style of the student on the fly, providing much higher knowledge transfer and skill set acquisition outcomes.",
    ask: "Turn our product guide into an interactive course.",
  },
];

/* ─── USE CASES ─── */
export default function UseCases() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section id="use-cases" className="snap-section bg-[#FAFAF8] border-t border-[#E7E2D8]">
      <div className="container-content w-full py-12 lg:py-14">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="gold-divider mx-auto" />
          <h2 className="section-title text-[#0F172A] mb-3">Use Cases</h2>
          <p className="text-base md:text-lg text-[#475569] leading-relaxed">
            An intelligent mentor for every <span className="text-[var(--gold-hover)] font-semibold">employee, partner and customer</span>.
            <span className="block text-[#64748B]">Personalised, interactive learning at scale, with metrics that matter.</span>
          </p>
        </div>

        <ol className="max-w-[1200px] mx-auto flex flex-col gap-4">
          {USE_CASES.map((u, i) => (
            <li
              key={u.audience}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center rounded-2xl bg-white border border-[#E7E2D8] p-5 lg:p-6 transition-all hover:border-[var(--gold)] hover:shadow-[0_10px_40px_rgba(15,23,42,0.06)]"
            >
              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-hover)] mb-1.5">
                  {String(i + 1).padStart(2, "0")} · {u.audience}
                </p>
                <h3 className="text-lg font-semibold text-[#0F172A] leading-snug">{u.title}</h3>
              </div>
              <p className="lg:col-span-5 text-sm text-[#475569] leading-relaxed lg:border-l-2 lg:border-[#E7E2D8] lg:pl-6">
                {u.body}
              </p>
              <button
                onClick={() => askAurilearn(u.ask)}
                className="group lg:col-span-3 text-left rounded-xl bg-[#F3EEE2] border border-transparent px-4 py-3 transition-colors hover:border-[var(--gold)] cursor-pointer"
                aria-label={`Ask Aurilearn AI: ${u.ask}`}
              >
                <span className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B] mb-1">
                  Ask Aurilearn AI
                  <svg className="text-[var(--gold-hover)] transition-transform group-hover:translate-x-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <span className="block text-sm italic text-[#0F172A] leading-snug">&ldquo;{u.ask}&rdquo;</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="max-w-[1200px] mx-auto mt-6 rounded-2xl bg-gradient-to-br from-[#0B1220] to-[#162035] px-6 py-8 text-center">
          <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">See Aurilearn in action</h3>
          <p className="text-sm md:text-base text-[#94A3B8] mb-5">Bring your content and watch it become a personal AI mentor.</p>
          <button onClick={() => setDemoOpen(true)} className="btn-gold text-sm px-6 py-2.5 cursor-pointer">
            Book a demo
          </button>
        </div>
      </div>

      <DemoRequestModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}
