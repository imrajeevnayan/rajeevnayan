import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/public/robots')({
  server: {
    handlers: {
      GET: async () => new Response('User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://www.rajeevnayan.in/sitemap.xml\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
      }),
    },
  },
})
