import TrackedLink from '@/components/contact/TrackedLink';
import { SITE } from '@/lib/site';

/* Fixed rail pinned to the right edge on every page. Icons only at rest; each
   one slides its label out on hover or keyboard focus. Hidden on small screens,
   where it would sit on top of the content. */
const ITEMS = [
  {
    key: 'phone',
    label: 'Phone',
    value: SITE.phoneText,
    href: SITE.phoneHref,
    event: 'telephone_click',
    icon: <path d="M7.2 3.5 4.8 5.9c-.5.5-.6 1.2-.3 1.8 2.5 5.5 6.3 9.3 11.8 11.8.6.3 1.3.2 1.8-.3l2.4-2.4-4-3-2 2c-2.7-1.4-4.9-3.6-6.3-6.3l2-2-3-4Z" />,
  },
  {
    key: 'email',
    label: 'Email',
    value: SITE.email,
    href: SITE.emailHref,
    event: 'email_click',
    icon: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></>,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: SITE.linkedinLabel,
    href: SITE.linkedinUrl,
    event: 'linkedin_click',
    external: true,
    icon: <><rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M7.5 10.5V17M7.5 7.2v.01M11.5 17v-4a2.6 2.6 0 0 1 5.2 0v4" /></>,
  },
];

export default function SideContactBar() {
  return (
    <aside className="side-bar" aria-label="Contact shortcuts">
      {ITEMS.map((item) => (
        <TrackedLink
          className="side-bar-item"
          key={item.key}
          href={item.href}
          eventName={item.event}
          aria-label={`${item.label}: ${item.value}`}
          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <span className="side-bar-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">{item.icon}</svg>
          </span>
          <span className="side-bar-text" aria-hidden="true">
            <span className="side-bar-label">{item.label}</span>
            <span className="side-bar-value">{item.value}</span>
          </span>
        </TrackedLink>
      ))}
    </aside>
  );
}
