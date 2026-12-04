/** People shown on the About page.
 *
 *  Names supplied by the client. The `role` values are still carried over from
 *  the design mock — confirm each one (and add surnames if the page should
 *  show them) before publishing.
 *
 *  !! The addresses below are GUESSES from a firstname@naukaplan.com pattern —
 *  confirm each mailbox exists. `linkedin` is intentionally empty: paste each
 *  person's real profile URL and the LinkedIn button appears on their card.
 *
 *  Optional per-person fields, all safe to leave out:
 *    photo    — path to a headshot in /public (e.g. '/team/sadiq.jpg').
 *               Without one the card shows a coloured tile with the initials.
 *    linkedin — full profile URL. Adds a LinkedIn button to the card.
 *    email    — that person's address. Adds a mail button to the card.
 *  Buttons only appear for the fields that are actually filled in, so nothing
 *  ever links somewhere that does not exist.
 */

export const TEAM = [
  { name: 'Sadiq', role: 'Founder & Lead', initials: 'S', photo: '/team/sadiq-ai-v4.webp', photoAlt: 'AI-generated representative portrait for Sadiq', email: 'sadiq@naukaplan.com', linkedin: '' },
  { name: 'Mohammed', role: 'Head of Strategy', initials: 'M', photo: '/team/mohammed-ai.webp', photoAlt: 'AI-generated representative portrait for Mohammed', email: 'mohammed@naukaplan.com', linkedin: '' },
  { name: 'Ali', role: 'Data Lead', initials: 'A', photo: '/team/ali-ai-v3.webp', photoAlt: 'AI-generated representative portrait for Ali', email: 'ali@naukaplan.com', linkedin: '' },
  { name: 'Zaid', role: 'Delivery Lead', initials: 'Z', photo: '/team/zaid-ai.webp', photoAlt: 'AI-generated representative portrait for Zaid', email: 'zaid@naukaplan.com', linkedin: '' },
];
