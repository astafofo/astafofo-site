"use client";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useState, useRef } from "react";
import {
  Menu,
  X,
  Pause,
  Play,
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import { sections } from "../config/site";
import Image from "next/image";

export function Brand() {
  return (
    <a href="#home" className="brand">
      <svg width="39" viewBox="0 0 44 36" aria-hidden>
        <path
          fill="currentColor"
          d="M0 34 19 2h8L8 34zm13 0L29 7l15 27H23l4-7h5l-3-6-8 13z"
        />
      </svg>
      ASTAFOFO
    </a>
  );
}
export function Navigation() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home"),
    [solid, shade] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    function update() {
      shade(scrollY > 25);
      set(
        sections
          .filter(
            (n) =>
              document.getElementById(n.toLowerCase())!.getBoundingClientRect()
                .top <
              innerHeight * 0.38,
          )
          .pop() || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={solid || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          toggle(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <div className="wrap flex justify-between items-center">
        <Brand />
        <button
          className="menu"
          ref={button}
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Toggle navigation"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {sections.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              href={"#" + n.toLowerCase()}
            >
              {n}
              {n === "Contact" && <ArrowUpRight size={15} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={{ y: 0, opacity: 1 }}
      animate={reduced ? { y: 0, opacity: 1 } : { y: 22, opacity: 0.55 }}
      viewport={{ once: true, margin: "0px 0px -5%" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Art() {
  const [paused, pause] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 1000], [0, 45]);
  return (
    <>
      <motion.div className="art" style={{ y: paused || reduced ? 0 : y }}>
        <Image
          className={paused ? "paused" : ""}
          src="/chrome.webp"
          alt="A continuous ribbon of polished silver folding into a knot"
          width={1440}
          height={1440}
          preload
          unoptimized
        />
      </motion.div>
      <div className="figure micro">
        Fig. 01 <i /> Liquid Chrome
        <button
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={() => {
            pause(!paused);
            document.body.classList.toggle("still", !paused);
          }}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </>
  );
}
export function Action({ primary = false }: { primary?: boolean }) {
  return (
    <a
      href={primary ? "#projects" : "#about"}
      className={"btn " + (primary ? "light" : "")}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.translate =
            (e.clientX - b.left - b.width / 2) * 0.06 +
            "px " +
            (e.clientY - b.top - b.height / 2) * 0.12 +
            "px";
        }
      }}
      onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
    >
      {primary ? "Explore my work" : "About Astafofo"}
      {primary ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
    </a>
  );
}
