import styles from "./logo.module.css";

const BODY =
  "M64.3 16.9Q68 11 75 11L110 11Q115 11 117.4 15.4L127.7 34L137.6 15.4Q140 11 145 11L179 11Q186 11 189.7 16.9L241.9 100.8Q244.5 105 241.8 109.2L223.7 136.8Q221 141 216 141L185 141Q180 141 177.4 136.7L165.3 117L151.8 136.9Q149 141 144 141L111 141Q106 141 103.3 136.8L91.3 117.5L77.8 136.9Q75 141 70 141L37.5 141Q32.5 141 29.8 136.8L12.2 109.2Q9.5 105 12.1 100.8Z";
const LETTER =
  "M77.5 24L104 24L86 55L131.5 55L150 24L176.5 24L129 105L102 105L119.5 75L73.5 75L56 105L27.5 105Z";
const SHINE =
  "M77.5 24L104 24L101 28.5L80 28.5L33 105L27.5 105ZM150 24L176.5 24L174 28.5L154 28.5L136.5 55L131.5 55ZM119.5 75L124 76L107.5 105L102 105Z";

/** `light` is the one-colour green version for dark backgrounds. */
export function Symbol({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <svg viewBox="8 9 238 134" className={className} aria-hidden="true">
      {light ? (
        <path d={BODY + LETTER} fill="var(--volt)" fillRule="evenodd" />
      ) : (
        <>
          <path d={BODY} fill="var(--charcoal)" />
          <path d={LETTER} fill="var(--volt)" />
          <path d={SHINE} fill="var(--white)" />
        </>
      )}
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={styles.logo} data-light={light || undefined}>
      <Symbol light={light} className={styles.symbol} />
      <span className={styles.word}>
        HUDDLE <small>MERCH</small>
      </span>
    </span>
  );
}
