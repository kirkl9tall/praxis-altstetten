'use client';
import { useEffect, useRef, useState } from 'react';
import FadeIn from '@/components/FadeIn';

const STEP = 4;

/* Shows four questions. Opening the last one shown brings the next four.
   All questions are in the server HTML; without JavaScript all of them are shown. */
export default function FaqList({ items }) {
  const [shown, setShown] = useState(STEP);
  const listRef = useRef(null);

  // The fourth question may already be open before this script has started
  useEffect(() => {
    if (listRef.current?.querySelectorAll('details')[STEP - 1]?.open) setShown(STEP * 2);
  }, []);

  return (
    <div className="faqList" ref={listRef}>
      <noscript>
        <style>{'.faqList .faqWaiting{display:block}'}</style>
      </noscript>
      {items.map((faq, i) => (
        <FadeIn key={faq.q} delay={(i % STEP) * 0.05} className={i < shown ? '' : 'faqWaiting'}>
          {/* Same name: only one answer is open at a time */}
          <details
            className="faqItem"
            name="home-faq"
            open={i === 0}
            onToggle={(e) => {
              if (e.currentTarget.open && i === shown - 1) setShown(shown + STEP);
            }}
          >
            <summary className="faqQuestionBtn">
              <span>{faq.q}</span>
              <span className="faqChevron" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </summary>
            <div className="faqAnswer">
              <p>{faq.a}</p>
            </div>
          </details>
        </FadeIn>
      ))}
    </div>
  );
}
