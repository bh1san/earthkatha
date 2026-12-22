"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/types/editorial";

const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  subject: z.string().trim().min(3),
  message: z.string().trim().min(10),
});

export function ContactForm({ locale }: { locale: Locale }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isNp = locale === "np";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = contactSchema.safeParse({ name, email, subject, message });
    if (!res.success) {
      setError(
        isNp
          ? "कृपया सबै विवरणहरू सही रूपमा भर्नुहोस् (सन्देश कम्तीमा १० अक्षर)।"
          : "Please complete all fields with a valid email and message (10+ characters).",
      );
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-ek-white border border-ek-gold p-6 flex items-start gap-3">
        <CheckCircle2 className="h-5 w-5 text-ek-red shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-ek-ink">
            {isNp ? "सन्देश प्राप्त भयो (डेमो पूर्वावलोकन)" : "Message Preview Submitted"}
          </h3>
          <p className="text-sm text-ek-muted mt-1">
            {isNp
              ? "उत्पादन संस्करणमा तपाईंको सन्देश सिधै सम्पादकीय डेस्कमा पठाइनेछ।"
              : "This is a demo form preview. In production, submissions route securely to newsroom@earthkatha.com."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-ek-white border border-ek-line p-6 sm:p-8 flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-ink">
          {isNp ? "नाम" : "Full Name"}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3.5 py-2.5 text-sm font-normal normal-case border border-ek-line-strong bg-ek-cream/40 focus:outline-none focus:border-ek-red"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-ink">
          {isNp ? "इमेल" : "Email Address"}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3.5 py-2.5 text-sm font-normal normal-case border border-ek-line-strong bg-ek-cream/40 focus:outline-none focus:border-ek-red"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-ink">
        {isNp ? "विषय" : "Subject"}
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="px-3.5 py-2.5 text-sm font-normal normal-case border border-ek-line-strong bg-ek-cream/40 focus:outline-none focus:border-ek-red"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-ink">
        {isNp ? "सन्देश" : "Message"}
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="px-3.5 py-2.5 text-sm font-normal normal-case border border-ek-line-strong bg-ek-cream/40 focus:outline-none focus:border-ek-red resize-y"
        />
      </label>
      {error && <p className="text-xs text-ek-red font-medium">{error}</p>}
      <Button type="submit" variant="primary" className="self-start">
        {isNp ? "सन्देश पठाउनुहोस्" : "Send Message"}
      </Button>
    </form>
  );
}
