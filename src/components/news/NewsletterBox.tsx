"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

const emailSchema = z.string().trim().email();

export function NewsletterBox({
  locale,
  dict,
}: {
  locale: Locale;
  dict: UiDictionary["newsletter"];
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(dict.invalidEmail);
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      className="bg-ek-surface-warm border-y border-ek-line py-12 sm:py-16"
      aria-label={dict.eyebrow}
    >
      <Container>
        <div className="bg-ek-ink text-ek-cream p-6 sm:p-10 lg:p-12 border-t-4 border-ek-red grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ek-gold">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.eyebrow}
            </span>
            <h2
              className={`text-2xl sm:text-3xl font-bold leading-tight text-white ${
                locale === "np" ? "font-np-display" : "font-editorial"
              }`}
            >
              {dict.title}
            </h2>
            <p className="text-sm sm:text-base text-ek-cream/80 leading-relaxed max-w-xl">
              {dict.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            {submitted ? (
              <div className="bg-ek-cream/10 border border-ek-gold/50 p-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-ek-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">{dict.successTitle}</p>
                  <p className="text-xs text-ek-cream/80 mt-1">{dict.successBody}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder={dict.placeholder}
                    aria-label={dict.placeholder}
                    className="flex-1 bg-ek-white text-ek-ink placeholder:text-ek-muted px-4 py-3 text-sm focus:outline-none min-w-0"
                  />
                  <Button type="submit" variant="accent" size="md" className="shrink-0 whitespace-nowrap">
                    {dict.cta}
                  </Button>
                </div>
                {error && <p className="text-xs text-[#ffd2cb]">{error}</p>}
                <p className="text-[11px] text-ek-cream/60">{dict.privacyNote}</p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
