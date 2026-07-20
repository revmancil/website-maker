import { useState } from 'react'
import { useSiteStore } from '../store/siteStore'

export function PagesPanel() {
  const pages = useSiteStore((s) => s.site.pages)
  const selectedPageId = useSiteStore((s) => s.selectedPageId)
  const selectPage = useSiteStore((s) => s.selectPage)
  const addPage = useSiteStore((s) => s.addPage)
  const removePage = useSiteStore((s) => s.removePage)
  const renamePage = useSiteStore((s) => s.renamePage)
  const reorderPages = useSiteStore((s) => s.reorderPages)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')

  return (
    <div className="wm-panel">
      <h3 className="wm-panel-title">Pages</h3>
      <ul className="wm-pages-list">
        {pages.map((page, index) => (
          <li key={page.id} className={page.id === selectedPageId ? 'wm-page-active' : ''}>
            {editingId === page.id ? (
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={() => {
                  if (draft.trim()) renamePage(page.id, draft.trim())
                  setEditingId(null)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') (e.target as HTMLInputElement).blur()
                }}
              />
            ) : (
              <button className="wm-page-name" onClick={() => selectPage(page.id)} onDoubleClick={() => {
                setEditingId(page.id)
                setDraft(page.title)
              }}>
                {page.title}
                <span className="wm-page-slug">/{page.slug}</span>
              </button>
            )}
            <div className="wm-page-actions">
              <button disabled={index === 0} title="Move up" onClick={() => reorderPages(index, index - 1)}>
                ↑
              </button>
              <button disabled={index === pages.length - 1} title="Move down" onClick={() => reorderPages(index, index + 1)}>
                ↓
              </button>
              <button
                disabled={pages.length <= 1}
                title="Delete page"
                onClick={() => {
                  if (confirm(`Delete page "${page.title}"?`)) removePage(page.id)
                }}
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button
        className="wm-add-page"
        onClick={() => {
          const title = window.prompt('Page title', 'New Page')
          if (title) addPage(title)
        }}
      >
        + Add page
      </button>
    </div>
  )
}
