"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Pause, Play } from "lucide-react";
import { Product } from "@/components/product";
import styles from "./how-it-works.module.css";

const SIZES = ["S", "M", "L", "XL"];

/* One order, followed from the quote to the first sale. The same crewneck
   stays on stage; each step changes it and the card in front of it. */
const STEPS = [
  {
    title: "Get one quote",
    body: "Tell us what you need. You get one price for the whole order.",
    card: (
      <div className={styles.row}>
        <p>
          <b>Your quote is ready</b>
          50 crewnecks, one price
        </p>
        <span className={styles.accept}>View</span>
      </div>
    ),
  },
  {
    title: "Everyone approves",
    body: "Share one link. Your people approve the design and pick their sizes.",
    card: (
      <div>
        <p className={styles.count}>
          <b>Approved</b>
          42 of 50 said yes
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
    title: "Everything arrives",
    body: "We print it, pack it and deliver it. You don’t have to chase anyone.",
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
  {
    title: "Open your store",
    body: "Sell your merch online, in a store with your own name on it.",
    card: (
      <div className={styles.row}>
        <p>
          <b>Your store is open</b>
          First crewneck sold
        </p>
        <span className={styles.accept}>Visit</span>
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
          <h1>From first quote to first sale.</h1>
          <p>Follow one order and see how it all comes together.</p>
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
              {/* Two more slide out when the order arrives; other merch joins them in the store. */}
              <Product name="hoodie" className={styles.shopLeft} sizes="440px" />
              <Product name="tee" className={styles.shopRight} sizes="440px" />
              <Product name="crewneck" className={styles.left} sizes="440px" />
              <Product name="crewneck" className={styles.right} sizes="440px" />
              <Product name="blank" sizes="440px" />
              <Product name="crewneck" className={styles.printed} sizes="440px" />
            </div>
            <div className={styles.awning} />
            {STEPS.map(({ title, card }, index) => (
              <div key={title} className={`${styles.card} ${styles[`card${index + 1}`]}`} data-on={index === active || undefined}>
                {card}
              </div>
            ))}
          </div>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
        </div>

        <Link className={`btn ${styles.next}`} href="/#features">
          See the dashboard <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
