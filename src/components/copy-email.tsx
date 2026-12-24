"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("Copy address");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it");
    }
    setTimeout(() => setStatus("Copy address"), 2500);
  }
  return <button type="button" className="btn quiet" onClick={copy} aria-live="polite">{status}</button>;
}
