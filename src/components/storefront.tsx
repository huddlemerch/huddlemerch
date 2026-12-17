"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { Product } from "@/components/product";
import type { Item, Store } from "@/data/stores";
import styles from "./storefront.module.css";

const SIZES = ["S", "M", "L", "XL"];
const KINDS = ["All", "Clothing", "Accessories"] as const;

type Line = { item: Item; size?: string; count: number };

function Card({ item, onAdd }: { item: Item; onAdd: (item: Item, size?: string) => void }) {
  const [size, setSize] = useState("M");
  const sized = item.kind === "Clothing";

  return (
    <li className={styles.card}>
      <div className={styles.photo}>
        <Product name={item.product} alt={`${item.name} with the Huddle Merch logo`} sizes="(max-width: 700px) 90vw, 400px" />
      </div>
      <div className={styles.name}>
        <h3>{item.name}</h3>
        <p>${item.price}</p>
      </div>
      {sized ? (
        <div className={styles.sizes} role="group" aria-label={`${item.name} size`}>
          {SIZES.map((option) => (
            <button key={option} type="button" aria-pressed={option === size} onClick={() => setSize(option)}>
              {option}
            </button>
          ))}
        </div>
      ) : (
        <p className={styles.one}>One size</p>
      )}
      <button
        type="button"
        className="btn"
        aria-label={`Add ${item.name} to cart`}
        onClick={() => onAdd(item, sized ? size : undefined)}
      >
        Add to cart
      </button>
    </li>
  );
}

export function Storefront({ store }: { store: Store }) {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const [lines, setLines] = useState<Line[]>([]);
  const cart = useRef<HTMLDialogElement>(null);

  const count = lines.reduce((sum, line) => sum + line.count, 0);
  const total = lines.reduce((sum, line) => sum + line.count * line.item.price, 0);

  function change(item: Item, size: string | undefined, by: number) {
    setLines((now) => {
      const same = (line: Line) => line.item === item && line.size === size;
      if (!now.some(same)) return [...now, { item, size, count: by }];
      return now
        .map((line) => (same(line) ? { ...line, count: line.count + by } : line))
        .filter((line) => line.count > 0);
    });
  }

  function add(item: Item, size?: string) {
    change(item, size, 1);
    cart.current?.showModal();
  }

  return (
    <div className={styles[store.theme]}>
      <div className={styles.demo}>
        <div className="wrap">
          <Link href="/#store">
            <ArrowLeft size={18} aria-hidden="true" /> Huddle Merch
          </Link>
          <p>Demo store</p>
        </div>
      </div>

      <header className={styles.header}>
        <div className="wrap">
          <p className={styles.logo}>{store.name}</p>
          <button type="button" className={styles.cartButton} onClick={() => cart.current?.showModal()}>
            <ShoppingCart size={20} aria-hidden="true" />
            <span className="srOnly">Open cart, items:</span> {count}
          </button>
        </div>
      </header>

      <main>
        <section className={styles.banner}>
          <div className="wrap">
            <div>
              <h1>{store.headline}</h1>
              <p>{store.blurb}</p>
              <a className={`btn ${styles.shop}`} href="#shop">
                Shop the drop
              </a>
            </div>
            <div className={styles.group}>
              {store.items.slice(0, 3).map((item) => (
                <Product key={item.product} name={item.product} sizes="(max-width: 860px) 60vw, 360px" eager />
              ))}
            </div>
          </div>
        </section>

        <section className={`wrap ${styles.shelf}`} id="shop">
          <div className={styles.bar}>
            <h2>The collection</h2>
            <div role="group" aria-label="Show">
              {KINDS.map((option) => (
                <button key={option} type="button" aria-pressed={option === kind} onClick={() => setKind(option)}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          <ul className={styles.grid}>
            {store.items
              .filter((item) => kind === "All" || item.kind === kind)
              .map((item) => (
                <Card key={item.product} item={item} onAdd={add} />
              ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="wrap">
          <h2>Want a store like this?</h2>
          <Link className="btn" href="/how-it-works">
            See how it works
          </Link>
        </div>
      </footer>

      {/* Clicking the dimmed page behind the cart closes it too. */}
      <dialog
        ref={cart}
        className={styles.cart}
        aria-label="Your cart"
        onClick={(event) => event.target === cart.current && cart.current.close()}
      >
        <div className={styles.cartInner}>
          <div className={styles.cartTop}>
            <h2>Your cart</h2>
            <button type="button" aria-label="Close cart" onClick={() => cart.current?.close()}>
              <X size={20} />
            </button>
          </div>
          {lines.length === 0 ? (
            <p className={styles.empty}>Your cart is empty. Add something you like.</p>
          ) : (
            <ul className={styles.lines}>
              {lines.map(({ item, size, count }) => (
                <li key={item.product + size}>
                  <div className={styles.thumb}>
                    <Product name={item.product} sizes="80px" />
                  </div>
                  <div>
                    <b>{item.name}</b>
                    <p>{size ? `Size ${size}, $${item.price}` : `$${item.price}`}</p>
                  </div>
                  <div className={styles.count}>
                    <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => change(item, size, -1)}>
                      <Minus size={16} />
                    </button>
                    <span>{count}</span>
                    <button type="button" aria-label={`Add one more ${item.name}`} onClick={() => change(item, size, 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className={styles.total}>
            <p>
              <span>Total</span> <b>${total}</b>
            </p>
            <p>This is a demo, so there’s no checkout yet.</p>
            <button type="button" className="btn" onClick={() => cart.current?.close()}>
              Keep shopping
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
