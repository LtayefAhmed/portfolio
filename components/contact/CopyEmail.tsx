"use client";

import { useState } from "react";

// Copies the address for people whose mail link opens the wrong app.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" onClick={copy} className="copy-email font-display text-sm text-muted">
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}
