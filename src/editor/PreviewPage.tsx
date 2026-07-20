import { useSiteStore } from '../store/siteStore'
import { BlockRenderer } from '../blocks/BlockRenderer'

export function PreviewPage() {
  const page = useSiteStore((s) => s.site.pages.find((p) => p.id === s.selectedPageId) ?? s.site.pages[0])
  const blocks = useSiteStore((s) => s.site.blocks)

  if (!page) return null

  return (
    <div className="wm-canvas-outer">
      <div className="wm-canvas-page wm-preview">
        {page.blockIds.map((id) => {
          const block = blocks[id]
          return block ? (
            <BlockRenderer key={id} block={block} editable={false} selected={false} onUpdate={() => {}} />
          ) : null
        })}
      </div>
    </div>
  )
}
