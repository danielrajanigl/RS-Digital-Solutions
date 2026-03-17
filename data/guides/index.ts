import { gastroGuides } from './gastro';
import { webdesignSeoGuides } from './webdesign-seo';
import { otherGuides } from './other';

export const guides = [...gastroGuides, ...webdesignSeoGuides, ...otherGuides];

export function getGuideBySlug(slug: string) {
  return guides.find(g => g.slug === slug);
}

export function getAllGuideSlugs() {
  return guides.map(g => g.slug);
}

export function getGuidesByCategory(category: string) {
  if (category === 'all') return guides;
  return guides.filter(g => g.category === category);
}
