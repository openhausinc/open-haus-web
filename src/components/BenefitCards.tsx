import {
  ShieldOff,
  Zap,
  DollarSign,
  Handshake,
  Wallet,
  Flame,
  CalendarPlus,
  UserPlus,
} from "lucide-react";

const buyerBenefits = [
  {
    icon: ShieldOff,
    title: "No upfront agent commitment",
    description: "Tour homes without signing a buyer-agent contract first.",
  },
  {
    icon: Zap,
    title: "Fast local showings",
    description: "Get matched quickly with a nearby licensed agent.",
  },
  {
    icon: DollarSign,
    title: "Transparent showing fee",
    description: "Know what the showing costs before you book.",
  },
  {
    icon: Handshake,
    title: "Option to hire the agent later",
    description: "Love your agent? You can choose to work with them going forward.",
  },
];

const agentBenefits = [
  {
    icon: Wallet,
    title: "Get paid for showings",
    description: "Earn a fee for every showing you complete.",
  },
  {
    icon: Flame,
    title: "Receive warm buyer opportunities",
    description: "Connect with buyers who are actively touring homes.",
  },
  {
    icon: CalendarPlus,
    title: "Fill open calendar slots",
    description: "Turn downtime into revenue with on-demand showings.",
  },
  {
    icon: UserPlus,
    title: "Convert great buyers into clients",
    description: "Build relationships that lead to full representation.",
  },
];

function BenefitGrid({
  title,
  subtitle,
  benefits,
}: {
  title: string;
  subtitle: string;
  benefits: typeof buyerBenefits;
}) {
  return (
    <div>
      <h3 className="text-2xl font-bold md:text-3xl">{title}</h3>
      <p className="mt-2 text-muted">{subtitle}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="rounded-2xl border border-border bg-card-bg p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
              <b.icon className="h-5 w-5 text-accent" aria-hidden />
            </div>
            <h4 className="mt-4 font-semibold">{b.title}</h4>
            <p className="mt-1 text-sm text-muted">{b.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BenefitCards() {
  return (
    <section id="buyers" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl space-y-20">
        <BenefitGrid
          title="For Buyers"
          subtitle="See homes on your terms."
          benefits={buyerBenefits}
        />
        <BenefitGrid
          title="For Agents"
          subtitle="Get paid. Build your pipeline."
          benefits={agentBenefits}
        />
      </div>
    </section>
  );
}
