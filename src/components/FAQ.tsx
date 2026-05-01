"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do I need to sign with an agent?",
    a: "No. Open Haus lets you tour homes without signing a buyer-agent contract. You pay a showing fee for the appointment, and that's it.",
  },
  {
    q: "Who shows me the home?",
    a: "A licensed local real estate agent matched to the property's area. All agents on Open Haus are verified and active in their market.",
  },
  {
    q: "Is the agent licensed?",
    a: "Yes. Every agent on the platform holds an active real estate license in the state where the property is located.",
  },
  {
    q: "What does the showing fee cover?",
    a: "The fee covers the agent's time to meet you at the property, provide access, and answer your questions during the tour.",
  },
  {
    q: "Can I hire the agent later?",
    a: "Absolutely. If you have a great experience, you can choose to work with that agent for your full home search. It's entirely up to you.",
  },
  {
    q: "Is Open Haus available everywhere?",
    a: "We're launching first in the Miami metro area, including Fort Lauderdale, Brickell, Coral Gables, Wynwood, Coconut Grove, and Miami Beach. More markets coming soon.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-muted transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-muted">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-10 rounded-3xl border border-border bg-card-bg px-6 md:px-8">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
