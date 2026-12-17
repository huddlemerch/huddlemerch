"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { NAV_LINKS } from "@/data/site";
import styles from "./nav.module.css";

export function Nav({ signups }: { signups: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const links = NAV_LINKS.map((link) => (
    <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
      {link.label}
    </Link>
  ));

  return (
    <nav className={styles.nav} aria-label="Main" ref={ref}>
      <div className={`wrap ${styles.bar}`} data-signups={signups}>
        <Link href="/#top" aria-label="Huddle Merch, home">
          <Logo />
        </Link>
        <div className={styles.links}>{links}</div>
        <div className={styles.end}>
          {signups && (
            <a className={`btn ${styles.cta}`} href="#notify">
              Get notified
            </a>
          )}
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <div id="menu" className={styles.sheet} hidden={!open}>
        {links}
      </div>
    </nav>
  );
}
