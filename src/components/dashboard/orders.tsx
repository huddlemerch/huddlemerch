import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Product, type ProductName } from "@/components/product";
import styles from "./dashboard.module.css";

type Order = { id: string; name: string; product: ProductName; sizes: [string, number][] };

/* Sample orders for a made-up club. */
const ORDERS: Order[] = [
  {
    id: "crewnecks",
    name: "Club crewnecks",
    product: "crewneck",
    sizes: [["S", 12], ["M", 18], ["L", 14], ["XL", 6]],
  },
  {
    id: "tees",
    name: "Race day T-shirts",
    product: "tee",
    sizes: [["S", 16], ["M", 24], ["L", 17], ["XL", 7]],
  },
  { id: "caps", name: "Volunteer caps", product: "cap", sizes: [["One size", 40]] },
  {
    id: "hoodies",
    name: "Coach hoodies",
    product: "hoodie",
    sizes: [["S", 4], ["M", 8], ["L", 9], ["XL", 3]],
  },
];

const STEPS = ["Sizes", "Approved", "Printing", "Shipped", "Delivered"];
/* What an order is called once that many steps are done. */
const STATUS = ["Collecting sizes", "Needs your OK", "Approved", "Printing", "Shipped", "Delivered"];
const NEEDS_OK = 1;
const APPROVED = 2;
const PRINTING = 3;
const DELIVERED = 5;

export const pieces = (order: Order) => order.sizes.reduce((sum, [, count]) => sum + count, 0);

/** The orders, shared by the dashboard and the orders screen. */
export function useOrders() {
  const [openId, open] = useState("crewnecks");
  const [reminded, setReminded] = useState(false);
  const [done, setDone] = useState<Record<string, number>>({
    crewnecks: NEEDS_OK,
    tees: 0,
    caps: 4,
    hoodies: DELIVERED,
  });

  // Approved orders move on to printing by themselves.
  useEffect(() => {
    if (!Object.values(done).includes(APPROVED)) return;
    const timer = setTimeout(
      () =>
        setDone((now) =>
          Object.fromEntries(Object.entries(now).map(([id, at]) => [id, at === APPROVED ? PRINTING : at])),
        ),
      1400,
    );
    return () => clearTimeout(timer);
  }, [done]);

  const waiting = ORDERS.filter(({ id }) => done[id] === NEEDS_OK);
  return {
    current: ORDERS.find(({ id }) => id === openId) ?? ORDERS[0],
    open,
    done,
    move: (id: string, to: number) => setDone((now) => ({ ...now, [id]: to })),
    reminded,
    remind: () => setReminded(true),
    waiting: waiting.length,
    next: waiting.at(0),
    active: ORDERS.filter(({ id }) => done[id] < DELIVERED).length,
    total: ORDERS.reduce((sum, order) => sum + pieces(order), 0),
  };
}

export type OrdersState = ReturnType<typeof useOrders>;

export function Orders({ orders }: { orders: OrdersState }) {
  const { current: order, done, reminded } = orders;
  const step = done[order.id];
  const most = Math.max(...order.sizes.map(([, count]) => count));

  const actions: { label: string; run?: () => void }[] = [
    reminded ? { label: "Reminder sent" } : { label: "Remind the last 16 people", run: orders.remind },
    { label: "Approve and print", run: () => orders.move(order.id, APPROVED) },
    { label: "Approved" },
    { label: "Printing now" },
    { label: "On its way to you" },
    { label: "Order again", run: () => orders.move(order.id, NEEDS_OK) },
  ];
  const action = actions[step];

  return (
    <>
      <h3>Orders</h3>
      <div className={styles.orders}>
        <ul className={styles.list}>
          {ORDERS.map((each) => (
            <li key={each.id}>
              <button type="button" aria-pressed={each === order} onClick={() => orders.open(each.id)}>
                <span className={styles.thumb}>
                  <Product name={each.product} sizes="56px" />
                </span>
                <span>
                  <b>{each.name}</b>
                  <span className={styles.status} data-ok={done[each.id] === NEEDS_OK || undefined}>
                    {STATUS[done[each.id]]}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className={`${styles.box} ${styles.detail}`}>
          <div className={styles.merch} key={order.id}>
            <Product name={order.product} sizes="(max-width: 900px) 80vw, 360px" />
          </div>
          <div className={styles.info}>
            <h4>{order.name}</h4>
            <p>{step === 0 ? "64 of 80 sizes in" : `${pieces(order)} pieces`}</p>
            <ul className={styles.sizes}>
              {order.sizes.map(([size, count]) => (
                <li key={size}>
                  <b>{size}</b>
                  <i>
                    <i style={{ width: `${(count / most) * 100}%` }} />
                  </i>
                  <span>{count}</span>
                </li>
              ))}
            </ul>
          </div>
          <ol className={styles.track}>
            {STEPS.map((name, index) => (
              <li key={name} data-on={index < step || undefined}>
                {name}
              </li>
            ))}
          </ol>
          {/* Stays focusable when there's nothing to do, so keyboard users keep their place. */}
          <button
            type="button"
            className={`btn ${styles.action}`}
            aria-disabled={!action.run}
            onClick={() => action.run?.()}
          >
            {!action.run && <Check size={20} strokeWidth={3} aria-hidden="true" />}
            {action.label}
          </button>
        </div>
      </div>
    </>
  );
}
