import { useState } from "react";
import { Symbol } from "@/components/logo";
import { Product } from "@/components/product";
import styles from "./dashboard.module.css";

const COLORS = [
  ["Green", "#c4f542"],
  ["White", "#ffffff"],
  ["Teal", "#14b8a6"],
  ["Purple", "#8b5cf6"],
] as const;

/** A small working editor: words, color and size land on the crewneck as you change them. */
export function DesignStudio() {
  const [text, setText] = useState("RIVERSIDE");
  const [color, setColor] = useState<string>(COLORS[0][1]);
  const [size, setSize] = useState(100);

  return (
    <>
      <h3>Design studio</h3>
      <div className={styles.studio}>
        <div className={styles.canvas}>
          <div>
            <Product name="blank" sizes="(max-width: 900px) 90vw, 540px" />
            {/* The one-color logo is drawn in --volt, so changing it here recolors the print. */}
            <div
              className={styles.print}
              style={{ "--volt": color, "--scale": size / 100 } as React.CSSProperties}
              aria-hidden="true"
            >
              <Symbol light />
              <b>{text}</b>
            </div>
          </div>
        </div>

        <div className={`${styles.box} ${styles.tools}`}>
          <label>
            <b>Your words</b>
            <input
              type="text"
              value={text}
              maxLength={12}
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => setText(event.target.value.toUpperCase())}
            />
          </label>
          <div role="group" aria-label="Print color">
            <b>Color</b>
            <div className={styles.swatches}>
              {COLORS.map(([name, value]) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={value === color}
                  style={{ background: value }}
                  onClick={() => setColor(value)}
                />
              ))}
            </div>
          </div>
          <label>
            <b>Size</b>
            <input
              type="range"
              min={60}
              max={130}
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
            />
          </label>
        </div>
      </div>
    </>
  );
}
