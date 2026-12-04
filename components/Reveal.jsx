'use client';

import { useEffect, useRef } from 'react';

/** Fades a block up as it scrolls into view.
 *
 *  The hidden start state is scoped to `html.js` (set by the inline script in
 *  the root layout), so with JavaScript off the content simply renders.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { node.classList.add('in'); return; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={ref} className={`reveal ${className}`.trim()} {...props}>{children}</Tag>;
}
