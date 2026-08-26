"use client";

import { useState, useCallback, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-subtle transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject: data.get("subject"), message }),
      });

      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again or email me directly.");
    }
  }, []);

  if (status === "success") {
    return (
      <div className="flex min-h-[20rem] flex-col items-center justify-center rounded-xl border border-border bg-surface p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <h3 className="mt-4 font-display text-xl font-bold">Message sent</h3>
        <p className="mt-2 text-sm text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
        <Button variant="ghost" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-border bg-elevated p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name <span className="text-error">*</span>
          </label>
          <input id="contact-name" name="name" type="text" required className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email <span className="text-error">*</span>
          </label>
          <input id="contact-email" name="email" type="email" required className={inputClass} placeholder="you@example.com" />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-subject" className={labelClass}>Subject</label>
        <input id="contact-subject" name="subject" type="text" className={inputClass} placeholder="What's this about?" />
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Message <span className="text-error">*</span>
        </label>
        <textarea id="contact-message" name="message" required rows={5} className={inputClass} placeholder="Tell me about your project..." />
      </div>

      {status === "error" && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-error/10 px-4 py-3 text-sm text-error">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {errorMessage}
        </div>
      )}

      <div className="mt-6">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "loading"}
          className="w-full sm:w-auto"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
