import { MapPin, CalendarDays, UserCheck, Home } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Enter the listing address",
    description: "Paste the address of any home you want to see.",
  },
  {
    icon: CalendarDays,
    title: "Pick a time",
    description: "Choose a window that works for your schedule.",
  },
  {
    icon: UserCheck,
    title: "Get matched with a local agent",
    description: "We connect you with a licensed agent near the property.",
  },
  {
    icon: Home,
    title: "Tour the home, no obligation",
    description: "See the home in person. No contracts, no pressure.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          How It Works
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          Four simple steps from address to front door.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                <step.icon className="h-6 w-6 text-accent" aria-hidden />
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted">
                Step {i + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
