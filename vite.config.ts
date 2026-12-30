import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const SOCIAL_IMAGE = { path: '/avatar.png', size: '531', alt: 'Portrait of Cody James Dela Cruz' }

/** Production origin without a trailing slash, or null when it isn't known. */
function resolveSiteOrigin(): string | null {
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time, without a scheme.
  const raw = process.env.SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (!raw) return null
  return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).origin
}

/**
 * Adds the head tags that need an absolute URL. Without a known origin,
 * canonical and og:url are left out and the images stay root-relative.
 */
function siteUrlTags(): Plugin {
  return {
    name: 'site-url-tags',
    transformIndexHtml() {
      const origin = resolveSiteOrigin()
      const image = `${origin ?? ''}${SOCIAL_IMAGE.path}`

      const tags: HtmlTagDescriptor[] = [
        // og:image:* describes the og:image before it, so the order matters.
        { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:width', content: SOCIAL_IMAGE.size }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:height', content: SOCIAL_IMAGE.size }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: SOCIAL_IMAGE.alt }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: SOCIAL_IMAGE.alt }, injectTo: 'head' },
      ]
      if (origin) {
        tags.unshift(
          { tag: 'link', attrs: { rel: 'canonical', href: `${origin}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${origin}/` }, injectTo: 'head' },
        )
      }
      return tags
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteUrlTags()],
})
