import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/public/sitemap')({
  server: {
    handlers: {
      GET: async () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.rajeevnayan.in/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url></urlset>`, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
      }),
    },
  },
})
