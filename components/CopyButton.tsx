"use client";
import { useState } from "react";
const IP = "play.skyforge.net";
export function CopyButton({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(IP); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <button onClick={copy} className={compact ? "copy compact" : "copy"} aria-label="Copy SkyForge server IP"><span>{copied ? "✓ Copied!" : "Copy Server IP"}</span><b>{compact ? IP : "⧉"}</b></button>;
}
