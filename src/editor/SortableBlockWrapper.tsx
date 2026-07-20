import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { ReactNode } from 'react'
import type { ContainerId } from '../types'
import { useSiteStore } from '../store/siteStore'

export function SortableBlockWrapper({
  blockId,
  container,
  selected,
  onSelect,
  children,
}: {
  blockId: string
  container: ContainerId
  selected: boolean
  onSelect: () => void
  children: ReactNode
}) {
  const removeBlock = useSiteStore((s) => s.removeBlock)
  const duplicateBlock = useSiteStore((s) => s.duplicateBlock)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: blockId,
    data: { container },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`wm-block-wrap${selected ? ' wm-block-selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      {selected && (
        <div className="wm-block-toolbar" onMouseDown={(e) => e.stopPropagation()}>
          <button className="wm-drag-handle" title="Drag to reorder" {...attributes} {...listeners}>
            ⠿
          </button>
          <button title="Duplicate" onClick={() => duplicateBlock(blockId)}>
            ⎘
          </button>
          <button title="Delete" onClick={() => removeBlock(blockId)}>
            ✕
          </button>
        </div>
      )}
      {children}
    </div>
  )
}
