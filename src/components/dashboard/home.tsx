import { ArrowRight } from "lucide-react";
import { Product } from "@/components/product";
import { pieces, type OrdersState } from "./orders";
import styles from "./dashboard.module.css";

const MONTHS = [
  ["Jul", 42],
  ["Aug", 65],
  ["Sep", 58],
  ["Oct", 96],
  ["Nov", 120],
  ["Dec", 178],
] as const;

export function Home({ orders, onOpen }: { orders: OrdersState; onOpen: (id: string) => void }) {
  const next = orders.next;
  const stats = [
    ["Active", orders.active],
    ["To approve", orders.waiting],
    ["Pieces", orders.total],
  ];

  return (
    <>
      <h3>Good morning, Riverside</h3>
      <dl className={styles.stats}>
        {stats.map(([label, value]) => (
          <div key={label} className={styles.box}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.home}>
        <div className={styles.box}>
          <h4>Pieces ordered</h4>
          <ul className={styles.chart}>
            {MONTHS.map(([month, count]) => (
              <li key={month}>
                <span className={month === "Dec" ? undefined : "srOnly"}>{count}</span>
                <i style={{ height: `${(count / 178) * 100}%` }} />
                <b>{month}</b>
              </li>
            ))}
          </ul>
        </div>
        <button type="button" className={styles.next} onClick={() => onOpen(next?.id ?? "crewnecks")}>
          <Product name={next?.product ?? "crewneck"} sizes="300px" />
          <span>
            <b>{next ? next.name : "All caught up"}</b>
            <span>{next ? `${pieces(next)} pieces, ready for your OK` : "Nothing needs your OK"}</span>
          </span>
          <span className={styles.go}>
            {next ? "Review" : "See orders"} <ArrowRight size={20} aria-hidden="true" />
          </span>
        </button>
      </div>
    </>
  );
}
