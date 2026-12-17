import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product, type ProductName } from "@/components/product";
import { STORES } from "@/data/stores";
import styles from "./dashboard.module.css";

const STORE = STORES[0];
const BANNERS = [
  ["Green", "var(--volt)"],
  ["Teal", "var(--lime-teal)"],
  ["Purple", "linear-gradient(115deg, #c4f542, #8b5cf6)"],
] as const;

/** Switch products on and off and the store beside it changes. */
export function StoreManager() {
  const [off, setOff] = useState<ProductName[]>(["tote"]);
  const [banner, setBanner] = useState<string>(BANNERS[0][1]);
  const shown = STORE.items.filter(({ product }) => !off.includes(product));

  function toggle(product: ProductName) {
    setOff((now) => (now.includes(product) ? now.filter((each) => each !== product) : [...now, product]));
  }

  return (
    <>
      <h3>Your store</h3>
      <div className={styles.manage}>
        <div className={styles.box}>
          <ul className={styles.products}>
            {STORE.items.map(({ product, name }) => (
              <li key={product}>
                <span className={styles.thumb}>
                  <Product name={product} sizes="48px" />
                </span>
                <b>{name}</b>
                <button
                  type="button"
                  role="switch"
                  aria-checked={!off.includes(product)}
                  aria-label={`${name} in store`}
                  onClick={() => toggle(product)}
                />
              </li>
            ))}
          </ul>
          <div className={styles.banner} role="group" aria-label="Banner color">
            <b>Banner</b>
            <div className={styles.swatches}>
              {BANNERS.map(([name, value]) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={value === banner}
                  style={{ background: value }}
                  onClick={() => setBanner(value)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={`${styles.box} ${styles.preview}`}>
          <div className={styles.hero} style={{ background: banner }}>
            <b>{STORE.headline}</b>
            <span>{STORE.name}</span>
          </div>
          <ul className={styles.shelf}>
            {shown.map(({ product, name }) => (
              <li key={product}>
                <Product name={product} alt={name} sizes="160px" />
              </li>
            ))}
            {shown.length === 0 && <li className={styles.empty}>Switch a product on to fill the shelf.</li>}
          </ul>
          <Link className={styles.go} href={`/store/${STORE.slug}`}>
            Open the store <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
