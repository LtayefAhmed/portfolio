"use client";

import { useState } from "react";
import { sound } from "@/lib/sound";

// Copies the address and stamps it as checked; the glass cube glows with it.
export function CopyEmail({ email, label, done, stamp }: { email: string; label: string; done: string; stamp: string }) {
  const [copied, setCopied] = useState(0);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied((n) => n + 1);
      sound.play("stamp");
      window.dispatchEvent(new Event("glass:verify"));
    } catch {
      setCopied(0);
    }
  };

  return (
    <>
      {copied > 0 && (
        <span key={copied} aria-hidden="true" className="stamp">
          <svg viewBox="0 0 20 20" width="16" height="16"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>
          {stamp}
        </span>
      )}
      <button type="button" onClick={copy} className="btn btn-line">
        <span aria-live="polite">{copied > 0 ? done : label}</span>
      </button>
    </>
  );
}
