"use client";
import { useState } from "react";
const faqs = [
  ["What Minecraft version does SkyForge support?", "SkyForge supports modern Minecraft Java versions. Check Discord for the currently recommended version."],
  ["Is SkyForge Java or Bedrock?", "This demo server is primarily presented as Java Edition compatible."],
  ["Is the server free to play?", "Yes. Joining and playing SkyForge is free for everyone."],
  ["How do I join?", "Launch Minecraft Java Edition, select Multiplayer, and add play.skyforge.net."],
  ["How do I report a player?", "Use the support channels in our Discord and include any helpful evidence."],
  ["Are purchases required to play?", "Never. Store ranks are optional cosmetic and quality-of-life upgrades."],
];
export function FAQ() { const [open, setOpen] = useState<number | null>(0); return <div className="faq-list">{faqs.map(([q,a], i) => <div className="faq" key={q}><button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{q}<span>{open === i ? "−" : "+"}</span></button><div className={open === i ? "answer open" : "answer"}><p>{a}</p></div></div>)}</div>; }
