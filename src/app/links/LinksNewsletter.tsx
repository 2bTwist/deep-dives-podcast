"use client";

import { useNewsletterSignup } from "@/components/site/useNewsletterSignup";

export function LinksNewsletter() {
  const { email, setEmail, company, setCompany, state, submit } = useNewsletterSignup();

  if (state === "success") {
    return (
      <p role="status" className="py-2 text-center font-display italic text-[22px] text-paper">
        You&rsquo;re in. Talk soon.
      </p>
    );
  }

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="flex gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="your@email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 w-full rounded-md border border-border bg-ink/60 px-4 font-body text-[16px] text-paper placeholder:text-muted focus:border-gold focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="h-12 shrink-0 rounded-md bg-gold px-5 font-body text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-bright disabled:opacity-50"
        >
          {state === "submitting" ? "Joining" : "Join"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-3 font-body text-[13px] text-paper">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
