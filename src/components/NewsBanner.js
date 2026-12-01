import { useEffect, useState } from "react";
import { Card } from "./ui/Card";
import { cx } from "../utils/cx";
import styles from "./NewsBanner.module.css";

const ROTATE_MS = 6000;

// Compact lime "News" ticker: shows one item at a time and rotates through them.
// Pauses on hover/focus; no auto-rotation for prefers-reduced-motion. Content lives in src/data/news.js
export function NewsBanner({ items, className }) {
  const live = items.filter((item) => item.live);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!query) return undefined;
    setReducedMotion(query.matches);
    const onChange = (event) => setReducedMotion(event.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (live.length < 2 || paused || reducedMotion) return undefined;
    const timer = setInterval(() => setActive((i) => (i + 1) % live.length), ROTATE_MS);
    return () => clearInterval(timer);
  }, [live.length, paused, reducedMotion, active]);

  if (live.length === 0) return null;

  return (
    <aside
      className={className}
      aria-labelledby="news-banner-label"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Card variant="lime" className={styles.banner}>
        <p id="news-banner-label" className={styles.label}>
          News
        </p>

        <div className={styles.viewport} aria-live={paused ? "polite" : "off"}>
          {live.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cx(styles.item, i === active && styles.active)}
              aria-hidden={i !== active}
              tabIndex={i === active ? 0 : -1}
            >
              <span className={styles.copy}>
                <span className={styles.tag}>{item.tag}</span>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.text}>{item.text}</span>
              </span>
              <span className={styles.cta}>
                {item.cta} <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>

        {live.length > 1 && (
          <div className={styles.dots} role="tablist" aria-label="News items">
            {live.map((item, i) => (
              <button
                key={item.href}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`${i + 1} of ${live.length}: ${item.tag}`}
                className={cx(styles.dot, i === active && styles.dotActive)}
                onClick={() => setActive(i)}
              >
                {i === active && !paused && !reducedMotion && (
                  <span key={active} className={styles.progress} style={{ animationDuration: `${ROTATE_MS}ms` }} />
                )}
              </button>
            ))}
          </div>
        )}
      </Card>
    </aside>
  );
}
