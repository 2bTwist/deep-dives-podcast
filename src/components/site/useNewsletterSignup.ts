"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

/** Shared state and submit for every newsletter form; all of them post to /api/newsletter. */
export function useNewsletterSignup() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [state, setState] = useState<Status>("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      if (!res.ok) throw new Error("request failed");
      setState("success");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  return { email, setEmail, company, setCompany, state, submit };
}
