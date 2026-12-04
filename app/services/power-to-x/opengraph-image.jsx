import { ogCard, ogBlurb, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = 'Power to X (P2X) engineering services from Naukaplan';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = 'force-static';

export default function Image() {
  return ogCard({
    eyebrow: 'Naukaplan · Power to X',
    title: 'Power to X (P2X).',
    description: ogBlurb('Feasibility, process design, engineering, project support and operational advisory for Power-to-X projects.'),
  });
}
