"use client";

import { useState } from "react";

type Role = "buyer" | "agent";

interface FormData {
  role: Role;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export default function WaitlistForm() {
  const [form, setForm] = useState<FormData>({
    role: "buyer",
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim() && form.email.trim()) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <section id="early-access" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-md rounded-3xl border border-border bg-card-bg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
            <svg className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="mt-4 text-xl font-bold">You&apos;re on the list!</h3>
          <p className="mt-2 text-sm text-muted">
            We&apos;ll reach out when Open Haus is live in your area.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="early-access" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-md">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          Get Early Access
        </h2>
        <p className="mt-3 text-center text-muted">
          Be the first to know when Open Haus launches in your market.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-3xl border border-border bg-card-bg p-8"
        >
          {/* Role toggle */}
          <fieldset>
            <legend className="mb-2 text-sm font-medium">I am a:</legend>
            <div className="flex gap-2">
              {(["buyer", "agent"] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => update("role", role)}
                  className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium capitalize transition-colors ${
                    form.role === role
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border text-muted hover:border-foreground/20"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="wl-name" className="mb-1 block text-sm font-medium">
              Name <span className="text-accent">*</span>
            </label>
            <input
              id="wl-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40"
            />
          </div>

          <div>
            <label htmlFor="wl-email" className="mb-1 block text-sm font-medium">
              Email <span className="text-accent">*</span>
            </label>
            <input
              id="wl-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40"
            />
          </div>

          <div>
            <label htmlFor="wl-phone" className="mb-1 block text-sm font-medium">
              Phone <span className="text-sm font-normal text-muted">(optional)</span>
            </label>
            <input
              id="wl-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40"
            />
          </div>

          <div>
            <label htmlFor="wl-address" className="mb-1 block text-sm font-medium">
              Listing address{" "}
              <span className="text-sm font-normal text-muted">(optional)</span>
            </label>
            <input
              id="wl-address"
              type="text"
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="Already have a home in mind?"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent/40 focus:ring-offset-2"
          >
            Join the Early Access List
          </button>
        </form>
      </div>
    </section>
  );
}
