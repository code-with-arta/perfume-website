"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [focused, setFocused] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reduce = useReducedMotion();

  function submit() {
    if (!formRef.current?.reportValidity()) return;
    setDone(true);
  }

  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-3xl px-6 py-28 text-center md:py-40">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-5xl font-light leading-[1.04] text-balance md:text-7xl">
            Discover your signature scent.
          </h2>
          <p className="mx-auto mt-7 max-w-md text-base leading-relaxed text-muted-foreground">
            Join the house list for private launches, layering notes, and
            invitations to the Paris atelier.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          {done ? (
            <p className="font-display text-2xl font-light italic text-gold-soft">
              Thank you. Watch for the first letter.
            </p>
          ) : (
            <form
              ref={formRef}
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
              className="mx-auto flex max-w-lg flex-col items-stretch gap-4 sm:flex-row sm:items-end"
            >
              <div className="relative flex-1">
                <label
                  htmlFor="newsletter-email"
                  className={`absolute left-5 top-1/2 -translate-y-1/2 text-[0.65rem] uppercase tracking-luxe transition-all duration-300 ${
                    focused || email
                      ? "-translate-y-[calc(50%+18px)] text-[0.58rem] text-gold"
                      : "text-muted-foreground/60"
                  }`}
                >
                  Your email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  className="h-16 w-full border border-hairline bg-transparent px-5 pt-4 text-base text-foreground outline-none transition-all duration-300 hover:border-foreground/20 focus:border-gold"
                />
                {/* Animated gold underline on focus */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 h-px bg-gold"
                  initial={false}
                  animate={reduce ? {} : { scaleX: focused ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ originX: 0 }}
                />
              </div>

              <MagneticButton onClick={submit} ariaLabel="Join the list">
                Join the list
              </MagneticButton>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
