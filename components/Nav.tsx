"use client";
import { useState } from "react";
const links = [["Home","#home"],["Game Modes","#modes"],["Features","#features"],["Store","#store"],["Rules","#rules"],["FAQ","#faq"]];
export function Nav() { const [open, setOpen] = useState(false); return <header><nav className="nav shell"><a href="#home" className="brand"><i>◆</i> SKY<span>FORGE</span></a><div className={open ? "navlinks open" : "navlinks"}>{links.map(([t,h]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}<a className="discord nav-discord" href="#community">Join Discord ↗</a></div><button className="menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span></span><span></span></button></nav></header>; }
