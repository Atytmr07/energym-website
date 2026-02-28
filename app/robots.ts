import { MetadataRoute } from 'next';
import { config } from '@/data/config';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = config.business.url || 'https://energym.com.tr';

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/'], // Example of disallowed route, adjust as needed
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
