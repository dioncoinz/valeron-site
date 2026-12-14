"use client";
import { useRef, useState } from "react";
import ArrowUpRight from "@/components/ArrowUpRight";
import { trackEnquiry } from "@/lib/analytics";
import { resolveDemoInterest } from "@/lib/demo-interest";

export default function ContactForm({ submitLabel = "Send enquiry", interest, formName = "contact_enquiry" }: { submitLabel?: string; interest?: string; formName?: "contact_enquiry" | "demo_request" }) {
  const demoInterest = resolveDemoInterest(interest);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  const attempt = useRef<{ payload: string; key: string; accepted: boolean } | null>(null);
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("sending"); setError("");
    const form = event.currentTarget; const formData = new FormData(form);
    const payload = { ...Object.fromEntries(["name", "company", "email", "phone", "message", "website"].map((key) => [key, String(formData.get(key) || "")])), ...(demoInterest ? { interest: demoInterest.key } : {}) };
    try {
      const snapshot = JSON.stringify(payload);
      if (!attempt.current || attempt.current.payload !== snapshot) {
        attempt.current = { payload: snapshot, key: `${Date.now()}.${crypto.randomUUID()}`, accepted: false };
      }
      if (attempt.current.accepted) { setStatus("sent"); return; }
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, submissionKey: attempt.current.key }) });
      const data = await response.json();
      if (!response.ok || !data.ok) { setStatus("error"); setError(data?.error || "Something went wrong. Please try again."); return; }
      if (data.accepted !== false && !(data.accepted === true && typeof data.receipt === "string")) {
        setStatus("error"); setError("We could not confirm your enquiry. Please try again."); return;
      }
      attempt.current.accepted = true;
      setStatus("sent"); form.reset();
      if (data.accepted === true) void trackEnquiry(data.receipt, demoInterest?.key);
    }
    catch { setStatus("error"); setError("Network error. Please try again."); }
    finally { inFlight.current = false; }
  }
  const inputClass = "mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#dd622d]";
  return <form id={formName} name={formName} action="/api/contact" method="post" className="mt-8 grid gap-6" onSubmit={onSubmit}>
    <div className="hidden"><label htmlFor="website">Website</label><input id="website" name="website" type="text" autoComplete="off" tabIndex={-1} /></div>
    <div className="grid gap-6 md:grid-cols-2">
      <div><label htmlFor="name" className="text-sm font-medium">Name</label><input id="name" name="name" required className={inputClass} autoComplete="name" /></div>
      <div><label htmlFor="company" className="text-sm font-medium">Company</label><input id="company" name="company" className={inputClass} autoComplete="organization" /></div>
      <div><label htmlFor="email" className="text-sm font-medium">Work email</label><input id="email" name="email" type="email" required className={inputClass} autoComplete="email" /></div>
      <div><label htmlFor="phone" className="text-sm font-medium">Phone <span className="text-[#747168]">(optional)</span></label><input id="phone" name="phone" type="tel" className={inputClass} autoComplete="tel" /></div>
    </div>
    <div><label htmlFor="message" className="text-sm font-medium">{demoInterest ? "Anything you’d like us to focus on? (optional)" : "What are you trying to improve?"}</label><textarea id="message" name="message" required={!demoInterest} rows={6} className={inputClass} placeholder={demoInterest ? demoInterest.placeholder : "Describe the operation, workflow or visibility gap."} /></div>
    <div className="flex flex-wrap items-center gap-4"><button type="submit" disabled={status === "sending"} className="button-primary disabled:cursor-wait disabled:opacity-60">{status === "sending" ? "Sending…" : submitLabel}<ArrowUpRight /></button><div aria-live="polite">{status === "sent" && <p className="text-sm text-green-700">Thanks—we’ve received your enquiry.</p>}{status === "error" && <p className="text-sm text-red-700">{error}</p>}</div></div>
  </form>;
}
