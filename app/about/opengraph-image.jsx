import { ogCard, ogBlurb, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = 'About Naukaplan — engineering with purpose';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = 'force-static';

export default function Image() {
  return ogCard({
    eyebrow: 'Naukaplan · About us',
    title: 'Engineering with purpose.',
    description: ogBlurb('An engineering and consultancy firm delivering expert-driven solutions to complex technical challenges across a wide range of industries.'),
  });
}
