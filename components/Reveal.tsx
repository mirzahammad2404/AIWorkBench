"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const show = (e: Element) => e.classList.add("in");
    if (!("IntersectionObserver" in window)) { els.forEach(show); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px -4% 0px" });
    els.forEach((e) => io.observe(e));
    const safety = setTimeout(() => els.forEach(show), 1600);
    return () => { io.disconnect(); clearTimeout(safety); };
  }, [path]);
  return null;
}
