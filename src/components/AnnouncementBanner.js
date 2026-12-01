import { Card } from "./ui/Card";
import styles from "./AnnouncementBanner.module.css";

// Lime call-out with a single external call to action; content lives in src/data
export function AnnouncementBanner({ announcement, className }) {
  const { label, title, text, cta, note } = announcement;

  return (
    <aside className={className} aria-labelledby="announcement-banner-title">
      <Card variant="lime" className={styles.banner}>
        <div>
          <p className={styles.label}>{label}</p>
          <h2 id="announcement-banner-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.action}>
          <a href={cta.href} target="_blank" rel="noopener noreferrer" className={styles.button}>
            {cta.label} <span aria-hidden="true">↗</span>
          </a>
          {note && <p className={styles.note}>{note}</p>}
        </div>
      </Card>
    </aside>
  );
}
