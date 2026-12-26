"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, Check } from "./icons";
import { site } from "@/config/site";

type Field = "name" | "phone" | "email" | "challenge" | "consent";
type Errors = Partial<Record<Field, string>>;

export function ContactForm({ challenges, success }: { challenges: string[]; success: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "fail">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if ((data.phone ?? "").replace(/\D/g, "").length < 10) next.phone = "Please enter a phone number with at least 10 digits.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((data.email ?? "").trim())) next.email = "Please enter a valid email address.";
    if (!data.challenge) next.challenge = "Please choose your main challenge.";
    if (data.consent !== "yes") next.consent = "Please agree so that we can reply to you.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    if (data.website) return setStatus("done"); // spam trap: people never fill this hidden field

    if (process.env.NEXT_PUBLIC_STATIC === "1") {
      // Static hosting (GitHub Pages) has no server: hand the enquiry to the visitor's mail app.
      const lines = [
        `Name: ${data.name}`,
        `Company: ${data.company || "-"}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `City: ${data.city || "-"}`,
        `Main challenge: ${data.challenge}`,
        "",
        data.message || "",
      ];
      window.location.href = `mailto:${site.email.value}?subject=${encodeURIComponent(`Conversation request: ${data.name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
      return setStatus("done");
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "done" : "fail");
    } catch {
      setStatus("fail");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-paper p-8 shadow-[var(--shadow)] sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-on-navy"><Check className="h-6 w-6" /></span>
        <p className="mt-5 font-serif text-2xl text-navy">{success}</p>
      </div>
    );
  }

  const input = "mt-2 block w-full rounded-lg border bg-paper px-4 py-3 text-base text-ink placeholder:text-muted focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/25";
  const ring = (k: Field) => (errors[k] ? "border-danger" : "border-[#8f8676]");
  const err = (k: Field) =>
    errors[k] ? (<p id={`${k}-err`} className="mt-1.5 text-sm text-danger">{errors[k]}</p>) : null;
  const a11y = (k: Field) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });
  const label = "text-[0.95rem] font-medium text-navy";
  const req = <span className="text-muted"> (required)</span>;

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-2xl border border-line bg-paper p-5 shadow-[var(--shadow)] sm:p-8" aria-label="Book a conversation">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name{req}</label>
          <input id="name" name="name" autoComplete="name" className={`${input} ${ring("name")}`} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="company" className={label}>Company</label>
          <input id="company" name="company" autoComplete="organization" className={`${input} border-[#8f8676]`} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone{req}</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={`${input} ${ring("phone")}`} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className={label}>Email{req}</label>
          <input id="email" name="email" type="email" autoComplete="email" className={`${input} ${ring("email")}`} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="city" className={label}>City</label>
          <input id="city" name="city" autoComplete="address-level2" className={`${input} border-[#8f8676]`} />
        </div>
        <div>
          <label htmlFor="challenge" className={label}>Main challenge{req}</label>
          <select id="challenge" name="challenge" defaultValue="" className={`${input} ${ring("challenge")} appearance-auto`} {...a11y("challenge")}>
            <option value="" disabled>Choose one</option>
            {challenges.map((c) => (<option key={c} value={c}>{c}</option>))}
          </select>
          {err("challenge")}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className={label}>Message <span className="text-muted">(optional)</span></label>
        <textarea id="message" name="message" rows={5} className={`${input} border-[#8f8676]`} />
      </div>

      {/* Spam trap, hidden from people and screen readers. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input id="consent" name="consent" type="checkbox" value="yes" className="mt-1 h-5 w-5 shrink-0 accent-[#12706b]" {...a11y("consent")} />
          <label htmlFor="consent" className="text-[0.95rem] leading-relaxed">
            I agree that Reva Gracia may use these details to reply to my enquiry, as set out in the{" "}
            <Link href="/privacy" className="text-teal underline underline-offset-2">Privacy Policy</Link>.
          </label>
        </div>
        {err("consent")}
      </div>

      <button type="submit" disabled={status === "sending"} data-track="form-submit" className="group mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3 font-medium text-on-navy transition-colors hover:bg-navy-2 disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Send"} <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      {status === "fail" && <p role="alert" className="mt-4 text-sm text-danger">Something went wrong. Please try again, or write to us directly.</p>}
      <div aria-live="polite" className="sr-only">{Object.keys(errors).length ? "Please correct the highlighted fields." : ""}</div>
    </form>
  );
}
