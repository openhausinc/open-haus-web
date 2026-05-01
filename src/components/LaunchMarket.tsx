import { MapPin } from "lucide-react";

const areas = [
  "Miami",
  "Fort Lauderdale",
  "Brickell",
  "Coral Gables",
  "Wynwood",
  "Coconut Grove",
  "Miami Beach",
];

export default function LaunchMarket() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10">
          <MapPin className="h-6 w-6 text-accent" aria-hidden />
        </div>
        <h2 className="mt-6 text-3xl font-bold md:text-4xl">
          Launching first in Miami.
        </h2>
        <p className="mt-4 text-muted">
          Early coverage areas include:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {areas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-border bg-card-bg px-4 py-1.5 text-sm font-medium"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
