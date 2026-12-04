
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function setMeta(attribute, key, content) {
  let meta = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, key)
    document.head.append(meta)
  }
  meta.content = content
}

export default function usePageMeta(title, description, {
  type = 'website',
  robots = 'index, follow',
  publishedTime,
  structuredData,
} = {}) {
  const location = useLocation()
  const structuredDataJson = structuredData ? JSON.stringify(structuredData) : null

  useEffect(() => {
    document.title = title

    setMeta('name', 'description', description)
    setMeta('name', 'robots', robots)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', 'CodeSphere')
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }

    canonical.href = new URL(location.pathname, window.location.origin).href
    setMeta('property', 'og:url', canonical.href)

    const publishedTimeMeta = document.querySelector('meta[property="article:published_time"]')
    if (publishedTime) {
      setMeta('property', 'article:published_time', publishedTime)
    } else {
      publishedTimeMeta?.remove()
    }

    let schema = document.getElementById('codesphere-structured-data')
    if (structuredDataJson) {
      if (!schema) {
        schema = document.createElement('script')
        schema.id = 'codesphere-structured-data'
        schema.type = 'application/ld+json'
        document.head.append(schema)
      }
      schema.textContent = structuredDataJson.replace(/</g, '\\u003c')
    } else {
      schema?.remove()
    }
  }, [title, description, type, robots, publishedTime, structuredDataJson, location.pathname])
}