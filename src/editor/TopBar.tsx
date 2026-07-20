import { useRef } from 'react'
import { useSiteStore } from '../store/siteStore'
import { exportSiteZip, exportSiteJson, importSiteJson } from '../exporter/exportSite'

export function TopBar({ previewMode, onTogglePreview }: { previewMode: boolean; onTogglePreview: () => void }) {
  const siteName = useSiteStore((s) => s.site.name)
  const setSiteName = useSiteStore((s) => s.setSiteName)
  const site = useSiteStore((s) => s.site)
  const loadSite = useSiteStore((s) => s.loadSite)
  const resetSite = useSiteStore((s) => s.resetSite)
  const undo = useSiteStore((s) => s.undo)
  const redo = useSiteStore((s) => s.redo)
  const canUndo = useSiteStore((s) => s.past.length > 0)
  const canRedo = useSiteStore((s) => s.future.length > 0)

  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <header className="wm-topbar">
      <div className="wm-topbar-left">
        <span className="wm-logo">🧩 Website Maker</span>
        <input
          className="wm-site-name"
          value={siteName}
          onChange={(e) => setSiteName(e.target.value)}
          aria-label="Site name"
        />
      </div>
      <div className="wm-topbar-center">
        <button onClick={undo} disabled={!canUndo} title="Undo">
          ↶ Undo
        </button>
        <button onClick={redo} disabled={!canRedo} title="Redo">
          ↷ Redo
        </button>
        <button onClick={onTogglePreview} className={previewMode ? 'wm-active' : ''}>
          {previewMode ? '✎ Edit' : '👁 Preview'}
        </button>
      </div>
      <div className="wm-topbar-right">
        <button
          onClick={() => {
            if (confirm('Start a new blank site? This clears the current site.')) resetSite()
          }}
        >
          New site
        </button>
        <button onClick={() => fileInputRef.current?.click()}>Import JSON</button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          onChange={async (e) => {
            const file = e.target.files?.[0]
            if (!file) return
            const text = await file.text()
            try {
              loadSite(importSiteJson(text))
            } catch {
              alert('That file is not a valid site export.')
            }
            e.target.value = ''
          }}
        />
        <button onClick={() => exportSiteJson(site)}>Export JSON</button>
        <button className="wm-btn-publish" onClick={() => exportSiteZip(site)}>
          Publish ⭳
        </button>
      </div>
    </header>
  )
}
