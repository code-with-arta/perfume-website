"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";

const fieldClass =
  "h-12 rounded-none border-0 border-b border-hairline bg-transparent px-0 text-base text-foreground placeholder:text-muted-foreground/60 focus-visible:border-gold focus-visible:ring-0";
const labelClass =
  "text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground";

export function ContactForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="font-display text-2xl font-light italic text-gold-soft">
        Thank you. The atelier will write back within two working days.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (e.currentTarget.reportValidity()) setDone(true);
      }}
      className="flex flex-col gap-7"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="c-name" className={labelClass}>
          Name
        </label>
        <Input id="c-name" name="name" required className={fieldClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-email" className={labelClass}>
          Email
        </label>
        <Input
          id="c-email"
          name="email"
          type="email"
          required
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={4}
          className={`resize-none border-0 border-b border-hairline bg-transparent py-2 text-base text-foreground placeholder:text-muted-foreground/60 focus-visible:border-gold focus-visible:outline-none`}
        />
      </div>
      <button
        type="submit"
        className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-primary px-8 py-3.5 text-[0.72rem] uppercase tracking-luxe text-primary-foreground transition-colors hover:bg-gold-soft active:scale-[0.98]"
      >
        Send message
      </button>
    </form>
  );
}
