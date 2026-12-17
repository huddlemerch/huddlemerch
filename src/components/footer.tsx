import { Logo } from "@/components/logo";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <Logo light />
        <p>© {new Date().getFullYear()} Huddle Merch</p>
      </div>
    </footer>
  );
}
