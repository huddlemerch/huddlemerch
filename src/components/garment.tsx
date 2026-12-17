import Image from "next/image";
import { Symbol } from "@/components/logo";
import folds from "../../public/shirt.webp";
import blackCrewneck from "../../public/huddle/crewneck-black.webp";
import whiteCrewneck from "../../public/huddle/crewneck-white.webp";
import blackHoodie from "../../public/huddle/hoodie-black.webp";
import whiteHoodie from "../../public/huddle/hoodie-white.webp";
import bulldog from "../../public/huddle/bulldog.svg";
import liberty from "../../public/huddle/liberty.svg";
import seniors from "../../public/huddle/seniors.svg";
import volleyball from "../../public/huddle/volleyball.svg";
import tee from "../../public/tee-green.webp";
import styles from "./garment.module.css";

/* Back row, then front row; left, then right. Each has its place in the CSS.
   The designs are School Vision templates (its public/template-art folder). */
const MATES = [
  { photo: blackHoodie, design: bulldog, place: "backLeft" },
  { photo: blackCrewneck, design: seniors, place: "backRight" },
  { photo: whiteCrewneck, design: liberty, place: "frontLeft" },
  { photo: whiteHoodie, design: volleyball, place: "frontRight" },
];

/** The neck label, printed on the cloth inside the collar. */
function Tag() {
  return (
    <div className={styles.neck}>
      <div className={styles.label}>
        <Symbol light className={styles.symbol} />
        <p className={styles.brand}>Huddle Merch</p>
        <p className={styles.fabric}>
          <b>M</b> 100% cotton
        </p>
        {/* Wash cold, no bleach, tumble dry, iron */}
        <svg viewBox="0 0 132 24" className={styles.care}>
          <path d="M2 6l4 15h18l4-15M2 8q3.3 3 6.5 0t6.500 0t6.500 0T28 8" />
          <path d="M49 3l11 18H38zM40 4l18 17M58 4L40 21" />
          <path d="M71 3h18v18H71z" />
          <circle cx="80" cy="12" r="6" />
          <path d="M104 20q1-9 10-9h12l3 9zM110 5h14l2 6" />
        </svg>
      </div>
    </div>
  );
}

/** Green T-shirt cotton behind its children: a close-up of its folds. On
    very wide and zoomed-out screens, the whole shirt with them on its chest, in a
    huddle with more merch. */
export function Garment({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.garment} data-garment>
      <Image src={folds} alt="" fill sizes="100vw" preload className={styles.folds} />
      <div className={styles.huddle} aria-hidden="true">
        {MATES.map(({ photo, design, place }) => (
          <div key={place} className={`${styles.mate} ${styles[place]}`}>
            <Image src={photo} alt="" sizes="1900px" />
            <Tag />
            <Image src={design} alt="" className={styles.print} />
          </div>
        ))}
      </div>
      <div className={styles.shirt} aria-hidden="true">
        <Image src={tee} alt="" fill sizes="2800px" className={styles.tee} />
        <div className={styles.grain} />
        <Tag />
      </div>
      {children}
    </div>
  );
}
