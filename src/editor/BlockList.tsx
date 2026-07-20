import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import type { ContainerId } from '../types'
import { useSiteStore } from '../store/siteStore'
import { BlockRenderer } from '../blocks/BlockRenderer'
import { SortableBlockWrapper } from './SortableBlockWrapper'

export function BlockList({ container, ids, emptyHint }: { container: ContainerId; ids: string[]; emptyHint: string }) {
  const blocks = useSiteStore((s) => s.site.blocks)
  const selectedBlockId = useSiteStore((s) => s.selectedBlockId)
  const selectBlock = useSiteStore((s) => s.selectBlock)
  const updateBlock = useSiteStore((s) => s.updateBlock)

  const { setNodeRef, isOver } = useDroppable({ id: `container::${container}`, data: { container } })

  return (
    <SortableContext items={ids} strategy={verticalListSortingStrategy}>
      <div ref={setNodeRef} className={`wm-block-list${isOver ? ' wm-block-list-over' : ''}`}>
        {ids.length === 0 && <div className="wm-empty-drop">{emptyHint}</div>}
        {ids.map((id) => {
          const block = blocks[id]
          if (!block) return null
          return (
            <SortableBlockWrapper
              key={id}
              blockId={id}
              container={container}
              selected={selectedBlockId === id}
              onSelect={() => selectBlock(id)}
            >
              <BlockRenderer
                block={block}
                editable
                selected={selectedBlockId === id}
                onUpdate={(patch) => updateBlock(id, patch)}
              />
            </SortableBlockWrapper>
          )
        })}
      </div>
    </SortableContext>
  )
}
