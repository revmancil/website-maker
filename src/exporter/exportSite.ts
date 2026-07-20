import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import type { Site } from '../types'
import { pageFileName, renderPageHtml } from './renderStaticHtml'
import publishedCss from '../styles/published.css?raw'

function slugFileSafe(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'site'
}

export async function exportSiteZip(site: Site) {
  const zip = new JSZip()
  zip.file('styles.css', publishedCss)
  for (const page of site.pages) {
    zip.file(pageFileName(page), renderPageHtml(site, page))
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `${slugFileSafe(site.name)}.zip`)
}

export function exportSiteJson(site: Site) {
  const blob = new Blob([JSON.stringify(site, null, 2)], { type: 'application/json' })
  saveAs(blob, `${slugFileSafe(site.name)}.json`)
}

export function importSiteJson(text: string): Site {
  const parsed = JSON.parse(text)
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.pages) || typeof parsed.blocks !== 'object') {
    throw new Error('Invalid site file')
  }
  return parsed as Site
}
