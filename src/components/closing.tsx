import Image from "next/image";
import { NotifyForm } from "@/components/notify-form";
import { SIGNUPS_OPEN } from "@/data/signups";
import fabric from "../../public/fabric.webp";
import patch from "../../public/patch.webp";
import styles from "./closing.module.css";

export function Closing() {
  return (
    <section className={styles.closing} id="notify">
      <Image src={fabric} alt="" fill sizes="100vw" className={styles.fabric} />
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h2>See you in the huddle.</h2>
          {SIGNUPS_OPEN ? (
            <>
              <p>Leave your email and we’ll tell you when we open.</p>
              <NotifyForm />
            </>
          ) : (
            <p>We’re getting Huddle Merch ready. Check back here for the opening.</p>
          )}
        </div>
        <Image
          src={patch}
          alt="The Huddle Merch symbol as a green embroidered patch"
          sizes="(max-width: 860px) 90vw, 640px"
          className={styles.patch}
        />
      </div>
    </section>
  );
}
