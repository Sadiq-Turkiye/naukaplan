'use client';

export function track(event, detail = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...detail });
}

export default function TrackedLink({ eventName, eventDetail, onClick, ...props }) {
  return (
    <a
      {...props}
      onClick={(event) => {
        track(eventName, eventDetail);
        onClick?.(event);
      }}
    />
  );
}
