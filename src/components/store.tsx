import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Product } from "@/components/product";
import { STORE_POINTS } from "@/data/site";
import { STORES } from "@/data/stores";
import styles from "./store.module.css";

/* An odd number, so every awning starts and ends on its own color. */
const STRIPES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export function Store() {
  return (
    <section className={`section ${styles.store}`} id="store">
      <div className="wrap">
        <div className={styles.top}>
          <h2>Open a store that’s all yours.</h2>
          <p>Step inside one of these demo stores and look around.</p>
        </div>

        {/* A street of shops: each one is a link to its store page. */}
        <ul className={styles.street}>
          {STORES.map((store) => (
            <li key={store.slug}>
              <Link href={`/store/${store.slug}`} className={`${styles.shop} ${styles[store.theme]}`}>
                <span className={styles.sign}>{store.name}</span>
                <span className={styles.awning} aria-hidden="true">
                  {STRIPES.map((stripe) => (
                    <i key={stripe} />
                  ))}
                </span>
                <span className={styles.window}>
                  {store.items.slice(0, 3).map((item) => (
                    <Product key={item.product} name={item.product} sizes="(max-width: 900px) 50vw, 240px" />
                  ))}
                  <span className={styles.door}>
                    Visit store <ArrowRight size={20} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className={styles.points}>
          {STORE_POINTS.map((point) => (
            <li key={point}>
              <Check size={20} strokeWidth={3} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
