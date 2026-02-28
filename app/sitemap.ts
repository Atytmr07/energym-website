import { MetadataRoute } from 'next';
import { config } from '@/data/config';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = config.business.url || 'https://energym.com.tr';
    const currentDate = new Date().toISOString();

    // Define static routes
    const routes = [
        '',
        // Add other static routes as they are created, e.g., '/hizmetlerimiz', '/iletisim'
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: currentDate,
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    return [...routes];
}
