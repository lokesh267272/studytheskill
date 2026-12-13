import type { MetadataRoute } from 'next';
import { COURSES } from '@/courses/registry';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://studytheskill.com';

  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1.0 },
    ...['/about', '/privacy', '/dbms/revision'].map(path => ({ url: baseUrl + path })),
  ];

  for (const course of COURSES) {
    entries.push({
      url: `${baseUrl}${course.basePath}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    });

    for (const mod of course.modules) {
      for (const topic of mod.topics) {
        entries.push({
          url: `${baseUrl}${course.basePath}/${topic.slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }
    }
  }

  return entries;
}
