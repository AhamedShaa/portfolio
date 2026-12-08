import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const DEFAULT_TITLE = document.title

/** Tags kept in sync per page so shared links and Google show the right title/description. */
const TAGS: { sel: string; attr: string; kind: 'title' | 'desc' | 'url' }[] = [
  { sel: 'meta[name="description"]', attr: 'content', kind: 'desc' },
  { sel: 'meta[property="og:title"]', attr: 'content', kind: 'title' },
  { sel: 'meta[name="twitter:title"]', attr: 'content', kind: 'title' },
  { sel: 'meta[property="og:description"]', attr: 'content', kind: 'desc' },
  { sel: 'meta[name="twitter:description"]', attr: 'content', kind: 'desc' },
  { sel: 'meta[property="og:url"]', attr: 'content', kind: 'url' },
  { sel: 'link[rel="canonical"]', attr: 'href', kind: 'url' },
]

/**
 * Sets the tab title, meta description, canonical URL and OG/Twitter tags for a page.
 * Optional `jsonLd` is injected as a page-specific structured-data script.
 * Everything is restored on unmount.
 */
export function usePageTitle(title?: string, description?: string, jsonLd?: object) {
  const { pathname } = useLocation()
  const ld = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const full = title ? `${title} | ${profile.name}` : DEFAULT_TITLE
    const url = profile.siteUrl + pathname
    const saved = TAGS.map(({ sel, attr, kind }) => {
      const el = document.querySelector(sel)
      const prev = el?.getAttribute(attr) ?? null
      const value = kind === 'title' ? (title ? full : null) : kind === 'desc' ? description : url
      if (el && value) el.setAttribute(attr, value)
      return { el, attr, prev }
    })
    document.title = full

    let script: HTMLScriptElement | undefined
    if (ld) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.text = ld
      document.head.appendChild(script)
    }

    return () => {
      document.title = DEFAULT_TITLE
      saved.forEach(({ el, attr, prev }) => el && prev !== null && el.setAttribute(attr, prev))
      script?.remove()
    }
  }, [title, description, pathname, ld])
}
