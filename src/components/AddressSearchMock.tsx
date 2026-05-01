"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function AddressSearchMock() {
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (address.trim()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-lg">
      <div className="flex items-center gap-2 rounded-full border border-border bg-card-bg p-2 shadow-sm transition-shadow focus-within:shadow-md">
        <Search className="ml-3 h-5 w-5 shrink-0 text-muted" aria-hidden />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter a listing address..."
          aria-label="Listing address"
          className="flex-1 bg-transparent px-1 py-2 text-foreground placeholder:text-muted/60 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent/40 focus:ring-offset-2"
        >
          Request a Showing
        </button>
      </div>
      {submitted && (
        <p className="mt-3 text-sm font-medium text-green-700" role="status">
          We received your request! We&apos;ll be in touch soon.
        </p>
      )}
    </form>
  );
}
