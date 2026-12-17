"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Pause, Play } from "lucide-react";
import { Symbol } from "@/components/logo";
import { Product } from "@/components/product";
import styles from "./how-it-works.module.css";

const SIZES = ["S", "M", "L", "XL"];

/* One order, followed from a message to the front door. The same crewneck
   stays on stage; each step changes it and the card in front of it. */
const STEPS = [
  {
    title: "Share your idea",
    body: "Tell us what you want and add your logo. No design skills needed.",
    card: (
      <div className={styles.message}>
        <span>
          <Symbol />
        </span>
        <p>Black crewnecks for our run club, please!</p>
      </div>
    ),
  },
  {
    title: "Accept the quote",
    body: "See your design and the price before you commit. Like it? Say yes online.",
    card: (
      <div className={styles.row}>
        <p>
          <b>Your quote is ready</b>
          50 crewnecks
        </p>
        <span className={styles.accept}>Accept</span>
      </div>
    ),
  },
  {
    title: "Collect the sizes",
    body: "Share one link with your group. Everyone picks their own size.",
    card: (
      <div>
        <p className={styles.count}>
          <b>What’s your size?</b>
          42 of 50 in
        </p>
        <div className={styles.sizes}>
          {SIZES.map((size) => (
            <span key={size} data-on={size === "M" || undefined}>
              {size}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Get it delivered",
    body: "We print everything and send it to you. All that’s left is to wear it.",
    card: (
      <div className={styles.row}>
        <span className={styles.tick}>
          <Check size={24} strokeWidth={3} />
        </span>
        <p>
          <b>Delivered</b>
          50 crewnecks, right on time
        </p>
      </div>
    ),
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  /* Loops for as long as it's on screen, unless paused. */
  useEffect(() => {
    if (!stage.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !seen) return;
    const timer = setTimeout(() => setActive((active + 1) % STEPS.length), 2800);
    return () => clearTimeout(timer);
  }, [playing, seen, active]);

  function go(step: number) {
    setActive((step + STEPS.length) % STEPS.length);
  }

  function swipe(event: React.TouchEvent) {
    const moved = event.changedTouches[0].clientX - touch.current;
    if (Math.abs(moved) > 40) go(active + (moved < 0 ? 1 : -1));
  }

  return (
    <section className={`section ${styles.how}`} id="how">
      <div className="wrap">
        <div className={styles.head}>
          <h2>Watch an idea become merch.</h2>
          <p>Follow one order, from the first message to the front door.</p>
        </div>

        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title} data-on={index === active || undefined} data-done={index < active || undefined}>
              <button
                type="button"
                aria-labelledby={`step-${index}`}
                aria-current={index === active ? "step" : undefined}
                onClick={() => go(index)}
              >
                {index + 1}
              </button>
              <div>
                <h3 id={`step-${index}`}>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.player}>
          {/* The crewneck travels sideways, staying under its step. */}
          <div
            ref={stage}
            className={styles.stage}
            data-step={active + 1}
            data-playing={(playing && seen) || undefined}
            aria-hidden="true"
            onTouchStart={(event) => {
              touch.current = event.touches[0].clientX;
            }}
            onTouchEnd={swipe}
          >
            <div className={styles.product}>
              {/* Two more slide out from behind when the order arrives. */}
              <Product name="crewneck" className={styles.left} sizes="440px" />
              <Product name="crewneck" className={styles.right} sizes="440px" />
              <Product name="blank" sizes="440px" />
              <Product name="crewneck" className={styles.printed} sizes="440px" />
            </div>
            {STEPS.map(({ title, card }, index) => (
              <div key={title} className={styles.card} data-on={index === active || undefined}>
                {card}
              </div>
            ))}
          </div>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
        </div>
      </div>
    </section>
  );
}
