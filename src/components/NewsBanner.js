import { Card } from "./ui/Card";
import styles from "./NewsBanner.module.css";

// Compact lime "News" strip: each item is one external link; content lives in src/data/news.js
export function NewsBanner({ items, className }) {
  const live = items.filter((item) => item.live);
  if (live.length === 0) return null;

  return (
    <aside className={className} aria-labelledby="news-banner-label">
      <Card variant="lime" className={styles.banner}>
        <p id="news-banner-label" className={styles.label}>
          News
        </p>
        <ul className={styles.list}>
          {live.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.item}>
                <span className={styles.tag}>{item.tag}</span>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.text}>{item.text}</span>
                <span className={styles.cta}>
                  {item.cta} <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </aside>
  );
}
