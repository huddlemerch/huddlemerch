"use client";

import { useRef, useState } from "react";
import { Check, House, Package, Palette, Store } from "lucide-react";
import { Logo } from "@/components/logo";
import { DesignStudio } from "@/components/dashboard/design-studio";
import { Home } from "@/components/dashboard/home";
import { Orders, useOrders } from "@/components/dashboard/orders";
import { StoreManager } from "@/components/dashboard/store-manager";
import styles from "./features.module.css";

const SCREENS = [
  { id: "home", name: "Dashboard", icon: House },
  { id: "orders", name: "Orders", icon: Package },
  { id: "design", name: "Design", icon: Palette },
  { id: "manage", name: "Store", icon: Store },
] as const;

type ScreenId = (typeof SCREENS)[number]["id"];

const INCLUDED = [
  "One link to collect everyone’s sizes",
  "Quotes and invoices in one place",
  "Past designs, ready to reuse",
  "Reports for each month",
];

/** A sneak peek of the app itself: four working screens with sample data. */
export function Features() {
  const [screen, setScreen] = useState<ScreenId>("home");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const orders = useOrders();

  function onKeyDown(event: React.KeyboardEvent) {
    const now = SCREENS.findIndex(({ id }) => id === screen);
    const last = SCREENS.length - 1;
    const next = {
      ArrowDown: now === last ? 0 : now + 1,
      ArrowRight: now === last ? 0 : now + 1,
      ArrowUp: now === 0 ? last : now - 1,
      ArrowLeft: now === 0 ? last : now - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setScreen(SCREENS[next].id);
    tabs.current[next]?.focus();
  }

  function openOrder(id: string) {
    orders.open(id);
    setScreen("orders");
    tabs.current[1]?.focus({ preventScroll: true });
  }

  const views: Record<ScreenId, React.ReactNode> = {
    home: <Home orders={orders} onOpen={openOrder} />,
    orders: <Orders orders={orders} />,
    design: <DesignStudio />,
    manage: <StoreManager />,
  };

  return (
    <section className={`section ${styles.tools}`} id="features">
      <div className="wrap">
        <div className={styles.intro}>
          <h2>Take a sneak peek inside.</h2>
          <p>Your orders, designs and store, all in one place. Go on, click around.</p>
        </div>

        <div className={styles.app}>
          <div className={styles.side}>
            <div className={styles.logo}>
              <Logo light />
            </div>
            <div role="tablist" aria-label="Screens" className={styles.tabs} onKeyDown={onKeyDown}>
              {SCREENS.map(({ id, name, icon: Icon }, index) => (
                <button
                  key={id}
                  ref={(node) => {
                    tabs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-controls={`panel-${id}`}
                  aria-selected={id === screen}
                  tabIndex={id === screen ? 0 : -1}
                  onClick={() => setScreen(id)}
                >
                  <Icon size={20} aria-hidden="true" />
                  <span>
                    {name}
                    {id === "design" && <span className={styles.long}> studio</span>}
                  </span>
                  {id === "orders" && orders.waiting > 0 && (
                    <span className={styles.badge}>
                      {orders.waiting}
                      <span className="srOnly"> waiting for your OK</span>
                    </span>
                  )}
                </button>
              ))}
            </div>
            <p className={styles.club}>Riverside Run Club</p>
          </div>

          {SCREENS.map(({ id }) => (
            <div
              key={id}
              role="tabpanel"
              id={`panel-${id}`}
              aria-labelledby={`tab-${id}`}
              className={styles.panel}
              data-off={id !== screen || undefined}
            >
              {views[id]}
            </div>
          ))}
        </div>

        <ul className={styles.included}>
          {INCLUDED.map((point) => (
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
