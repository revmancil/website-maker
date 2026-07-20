import { useDraggable } from '@dnd-kit/core'
import { PALETTE } from '../blocks/registry'

function PaletteItem({ type, label, icon, description }: (typeof PALETTE)[number]) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette:${type}`,
    data: { fromPalette: true, blockType: type },
  })

  return (
    <button
      ref={setNodeRef}
      className={`wm-palette-item${isDragging ? ' wm-dragging' : ''}`}
      {...listeners}
      {...attributes}
      title={description}
    >
      <span className="wm-palette-icon">{icon}</span>
      <span>{label}</span>
    </button>
  )
}

export function BlockPalette() {
  return (
    <div className="wm-panel">
      <h3 className="wm-panel-title">Add blocks</h3>
      <p className="wm-panel-hint">Drag a block onto the page.</p>
      <div className="wm-palette-grid">
        {PALETTE.map((entry) => (
          <PaletteItem key={entry.type} {...entry} />
        ))}
      </div>
    </div>
  )
}
