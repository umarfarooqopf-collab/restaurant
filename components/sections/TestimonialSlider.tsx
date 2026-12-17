"use client";

import { useState } from "react";
import type { Testimonial } from "@/data/testimonials";
import { ArrowLeftIcon, ArrowRightIcon, StarIcon } from "@/components/ui/Icons";
import styles from "./Testimonials.module.css";

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const go = (i: number) => setIndex((i + count) % count);
  const t = items[index];

  return (
    <div className={styles.slider} aria-roledescription="carousel" aria-label="Guest reviews">
      <figure className={styles.slide} aria-live="polite" key={index}>
        {t.rating ? (
          <div className={styles.stars} aria-label={`${t.rating} out of 5 stars`} role="img">
            {Array.from({ length: 5 }, (_, i) => (
              <StarIcon key={i} filled={i < t.rating!} />
            ))}
          </div>
        ) : null}
        <blockquote className={styles.quote}>“{t.quote}”</blockquote>
        <figcaption className={styles.author}>
          <strong>{t.author}</strong>
          {t.source && <span> · {t.source}</span>}
        </figcaption>
      </figure>

      {count > 1 && (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={() => go(index - 1)}>
            <ArrowLeftIcon />
            <span className="visually-hidden">Previous review</span>
          </button>
          <div className={styles.dots}>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={styles.dot}
                aria-current={i === index}
                onClick={() => go(i)}
              >
                <span className="visually-hidden">Show review {i + 1}</span>
              </button>
            ))}
          </div>
          <button type="button" className={styles.arrow} onClick={() => go(index + 1)}>
            <ArrowRightIcon />
            <span className="visually-hidden">Next review</span>
          </button>
        </div>
      )}
    </div>
  );
}
