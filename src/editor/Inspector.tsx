import type { Block } from '../types'
import { useSiteStore } from '../store/siteStore'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="wm-field">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function Inspector() {
  const selectedBlockId = useSiteStore((s) => s.selectedBlockId)
  const block = useSiteStore((s) => (s.selectedBlockId ? s.site.blocks[s.selectedBlockId] : null))
  const updateBlock = useSiteStore((s) => s.updateBlock)

  if (!selectedBlockId || !block) {
    return (
      <div className="wm-panel">
        <h3 className="wm-panel-title">Properties</h3>
        <p className="wm-panel-hint">Select a block to edit its properties.</p>
      </div>
    )
  }

  const set = (patch: Partial<Block>) => updateBlock(block.id, patch)

  return (
    <div className="wm-panel">
      <h3 className="wm-panel-title">Properties</h3>
      <p className="wm-panel-hint">{block.type[0].toUpperCase() + block.type.slice(1)} block</p>

      {block.type === 'hero' && (
        <>
          <Field label="Background image URL">
            <input value={block.imageUrl} onChange={(e) => set({ imageUrl: e.target.value })} placeholder="https://…" />
          </Field>
          <Field label="Button link">
            <input value={block.buttonLink} onChange={(e) => set({ buttonLink: e.target.value })} placeholder="https://…" />
          </Field>
          <Field label="Dark overlay">
            <input type="checkbox" checked={block.overlay} onChange={(e) => set({ overlay: e.target.checked })} />
          </Field>
        </>
      )}

      {block.type === 'heading' && (
        <>
          <Field label="Level">
            <select value={block.level} onChange={(e) => set({ level: Number(e.target.value) as 1 | 2 | 3 })}>
              <option value={1}>H1</option>
              <option value={2}>H2</option>
              <option value={3}>H3</option>
            </select>
          </Field>
          <Field label="Alignment">
            <select value={block.align} onChange={(e) => set({ align: e.target.value as any })}>
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </Field>
        </>
      )}

      {block.type === 'text' && (
        <Field label="Alignment">
          <select value={block.align} onChange={(e) => set({ align: e.target.value as any })}>
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </Field>
      )}

      {block.type === 'image' && (
        <>
          <Field label="Image URL">
            <input value={block.url} onChange={(e) => set({ url: e.target.value })} placeholder="https://…" />
          </Field>
          <Field label="Alt text">
            <input value={block.alt} onChange={(e) => set({ alt: e.target.value })} placeholder="Describe the image" />
          </Field>
          <Field label="Width">
            <select value={block.width} onChange={(e) => set({ width: e.target.value as any })}>
              <option value="full">Full width</option>
              <option value="contained">Contained</option>
            </select>
          </Field>
        </>
      )}

      {block.type === 'button' && (
        <>
          <Field label="Link">
            <input value={block.link} onChange={(e) => set({ link: e.target.value })} placeholder="https://…" />
          </Field>
          <Field label="Style">
            <select value={block.style} onChange={(e) => set({ style: e.target.value as any })}>
              <option value="primary">Primary</option>
              <option value="outline">Outline</option>
            </select>
          </Field>
          <Field label="Alignment">
            <select value={block.align} onChange={(e) => set({ align: e.target.value as any })}>
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </Field>
        </>
      )}

      {block.type === 'spacer' && (
        <Field label={`Height (${block.height}px)`}>
          <input
            type="range"
            min={8}
            max={200}
            value={block.height}
            onChange={(e) => set({ height: Number(e.target.value) })}
          />
        </Field>
      )}

      {block.type === 'columns' && (
        <Field label="Number of columns">
          <select
            value={block.columns}
            onChange={(e) => {
              const columns = Number(e.target.value) as 2 | 3
              const columnIds = Array.from({ length: columns }, (_, i) => block.columnIds[i] ?? [])
              set({ columns, columnIds })
            }}
          >
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
        </Field>
      )}
    </div>
  )
}
