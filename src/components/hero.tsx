import { ArrowDown } from "lucide-react";
import { NotifyForm } from "@/components/notify-form";
import { Product } from "@/components/product";
import { GROUPS } from "@/data/site";
import styles from "./hero.module.css";

/* Back to front */
const MERCH = ["crewneck", "hoodie", "tee", "cap", "tumbler", "tote"] as const;

export function Hero({ signups }: { signups: boolean }) {
  return (
    <header className={styles.header}>
      <div className={styles.hero}>
        <div className={`wrap ${styles.inner}`}>
          <div className={styles.copy}>
            <p className={styles.soon}>
              <span>Coming soon</span> Manage. Order. Sell.
            </p>
            <h1 className={styles.brand}>
              Huddle <small>Merch</small>
            </h1>
            <p className={styles.headline}>
              <span>Everyone approves.</span> <span>Everything arrives.</span>
            </p>
            <p className={styles.lede}>One link. One quote. One store.</p>
            {signups ? (
              <NotifyForm />
            ) : (
              <a className={`btn ${styles.cta}`} href="#features">
                See the dashboard <ArrowDown size={20} aria-hidden="true" />
              </a>
            )}
          </div>

          <div
            className={styles.huddle}
            role="img"
            aria-label="Huddle Merch crewneck, hoodie, T-shirt, cap, tumbler and tote, close together"
          >
            {MERCH.map((name) => (
              <Product key={name} name={name} className={styles[name]} sizes="(max-width: 900px) 60vw, 400px" eager />
            ))}
          </div>
        </div>
      </div>

      {/* Enough copies to fill a very wide screen; sliding by one leaves no seam. Screen readers get one. */}
      <section className={styles.tape} aria-label="Who it’s for">
        <div className={styles.track}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}>
              {GROUPS.map((group) => (
                <li key={group}>{group}</li>
              ))}
            </ul>
          ))}
        </div>
      </section>
    </header>
  );
}
