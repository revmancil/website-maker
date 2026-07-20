import type { Block, Page, Site } from '../types'

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderBlock(block: Block, blocks: Record<string, Block>): string {
  switch (block.type) {
    case 'hero':
      return `
<section class="wm-hero" ${block.imageUrl ? `style="background-image:url('${escapeHtml(block.imageUrl)}')"` : ''}>
  ${block.overlay ? '<div class="wm-hero-overlay"></div>' : ''}
  <div class="wm-hero-content">
    <h1 class="wm-hero-heading">${escapeHtml(block.heading)}</h1>
    <div class="wm-hero-sub">${escapeHtml(block.subheading)}</div>
    <a class="wm-btn wm-btn-primary" href="${escapeHtml(block.buttonLink || '#')}">${escapeHtml(block.buttonText)}</a>
  </div>
</section>`
    case 'heading':
      return `<div class="wm-block-pad" style="text-align:${block.align}"><h${block.level} class="wm-heading wm-heading-${block.level}">${escapeHtml(block.text)}</h${block.level}></div>`
    case 'text':
      return `<div class="wm-block-pad" style="text-align:${block.align}"><div class="wm-text">${block.html}</div></div>`
    case 'image':
      return `
<figure class="wm-block-pad wm-image wm-image-${block.width}">
  ${block.url ? `<img src="${escapeHtml(block.url)}" alt="${escapeHtml(block.alt)}" loading="lazy" />` : ''}
  ${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ''}
</figure>`
    case 'button':
      return `<div class="wm-block-pad" style="text-align:${block.align}"><a class="wm-btn wm-btn-${block.style}" href="${escapeHtml(block.link || '#')}">${escapeHtml(block.text)}</a></div>`
    case 'spacer':
      return `<div class="wm-spacer" style="height:${block.height}px"></div>`
    case 'divider':
      return `<div class="wm-block-pad"><hr class="wm-divider" /></div>`
    case 'columns':
      return `
<div class="wm-block-pad wm-columns" style="grid-template-columns:repeat(${block.columns},1fr)">
  ${block.columnIds
    .map(
      (ids) =>
        `<div class="wm-column">${ids
          .map((id) => (blocks[id] ? renderBlock(blocks[id], blocks) : ''))
          .join('\n')}</div>`
    )
    .join('\n')}
</div>`
  }
}

function renderNav(site: Site, currentPage: Page): string {
  return `<nav class="wm-site-nav"><div class="wm-nav-inner"><span class="wm-nav-brand">${escapeHtml(site.name)}</span><div class="wm-nav-links">${site.pages
    .map((p) => {
      const href = p.slug ? `${p.slug}.html` : 'index.html'
      const active = p.id === currentPage.id ? ' class="active"' : ''
      return `<a href="${href}"${active}>${escapeHtml(p.title)}</a>`
    })
    .join('')}</div></div></nav>`
}

export function renderPageHtml(site: Site, page: Page): string {
  const body = page.blockIds.map((id) => (site.blocks[id] ? renderBlock(site.blocks[id], site.blocks) : '')).join('\n')
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(page.title)} — ${escapeHtml(site.name)}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  ${renderNav(site, page)}
  <main>
  ${body}
  </main>
</body>
</html>
`
}

export function pageFileName(page: Page): string {
  return page.slug ? `${page.slug}.html` : 'index.html'
}
