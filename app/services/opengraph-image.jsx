import { ogCard, ogBlurb, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = 'Naukaplan engineering services';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = 'force-static';

export default function Image() {
  return ogCard({
    eyebrow: 'Naukaplan · Our services',
    title: 'Engineering solutions for lasting progress.',
    description: ogBlurb('Six specialist disciplines: Power-to-X, CFD simulation, building physics, marine design, plant engineering and green data centres.'),
  });
}
