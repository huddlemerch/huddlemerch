import { Plus } from "lucide-react";
import { FAQS } from "@/data/site";
import styles from "./faq.module.css";

export function Faq() {
  return (
    <section className={`section ${styles.faq}`} id="faq">
      <div className={`wrap ${styles.inner}`}>
        <h2>Questions, answered.</h2>
        <div>
          {FAQS.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>
                {item.q}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
