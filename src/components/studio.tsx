"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Product, type ProductName } from "@/components/product";
import styles from "./studio.module.css";

const IDEAS: { label: string; product: ProductName; prompt: string }[] = [
  { label: "Run club", product: "crewneck", prompt: "A bold green logo for our run club, on a black crewneck." },
  { label: "Staff", product: "cap", prompt: "A clean cap for our staff, with just the symbol on the front." },
  { label: "Volunteers", product: "tote", prompt: "Canvas totes for our volunteers, with a small logo in black." },
];

export function Studio() {
  const [active, setActive] = useState(0);
  const idea = IDEAS[active];
  const [typed, setTyped] = useState(idea.prompt.length);
  const done = typed >= idea.prompt.length;

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setTyped(typed + 1), 16);
    return () => clearTimeout(timer);
  }, [typed, done]);

  function pick(index: number) {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(index);
    setTyped(still ? IDEAS[index].prompt.length : 0);
  }

  return (
    <section className={`section ${styles.studio}`} id="studio">
      <div className={`wrap ${styles.stage}`}>
        <h2>
          <span className={styles.line}>Say it.</span> <span className={styles.line}>See it.</span>{" "}
          <span className={styles.line}>Wear it.</span>
        </h2>
        <div className={styles.canvas} data-done={done}>
          <Product key={idea.product} name={idea.product} sizes="(max-width: 860px) 90vw, 620px" />
        </div>
        <div className={styles.prompt}>
          <p className="srOnly" aria-live="polite">
            {idea.prompt}
          </p>
          <p className={styles.typed} aria-hidden="true">
            <Sparkles size={24} />
            <span>
              {idea.prompt.slice(0, typed)}
              {!done && <i />}
            </span>
          </p>
          <div className={styles.ideas} role="group" aria-label="Example ideas">
            {IDEAS.map((item, index) => (
              <button key={item.label} type="button" aria-pressed={index === active} onClick={() => pick(index)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <p className={styles.note}>
          Describe your idea and the AI studio turns it into artwork that’s ready to print.
        </p>
      </div>
    </section>
  );
}
