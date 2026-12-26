"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

const MESSAGES = { idle: "", copied: "Copied!", failed: "Copy failed" };

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="copy-email">
      <span className="email">{email}</span>
      <button type="button" className="copy-btn" onClick={copy} aria-label={`Copy ${email}`} title="Copy">
        {status === "copied" ? <CheckIcon size={22} /> : <CopyIcon size={22} />}
      </button>
      <span className="copy-status" role="status">{MESSAGES[status]}</span>
    </div>
  );
}
