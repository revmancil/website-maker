import { useSiteStore } from '../store/siteStore'
import { BlockList } from './BlockList'

export function Canvas() {
  const selectBlock = useSiteStore((s) => s.selectBlock)
  const page = useSiteStore((s) => s.site.pages.find((p) => p.id === s.selectedPageId) ?? s.site.pages[0])

  if (!page) return null

  return (
    <div className="wm-canvas-outer" onClick={() => selectBlock(null)}>
      <div className="wm-canvas-page">
        <BlockList container="root" ids={page.blockIds} emptyHint="Drag a block here to get started" />
      </div>
    </div>
  )
}
