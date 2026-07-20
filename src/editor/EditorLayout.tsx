import { useState } from 'react'
import { DndContext, DragOverlay, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import { useSiteStore } from '../store/siteStore'
import type { ContainerId } from '../types'
import { PALETTE } from '../blocks/registry'
import { TopBar } from './TopBar'
import { PagesPanel } from './PagesPanel'
import { BlockPalette } from './BlockPalette'
import { Canvas } from './Canvas'
import { PreviewPage } from './PreviewPage'
import { Inspector } from './Inspector'

type ActiveDrag = { kind: 'palette'; blockType: string } | { kind: 'block'; blockId: string }

export function EditorLayout() {
  const [previewMode, setPreviewMode] = useState(false)
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null)

  const addBlock = useSiteStore((s) => s.addBlock)
  const moveBlock = useSiteStore((s) => s.moveBlock)
  const blocks = useSiteStore((s) => s.site.blocks)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  function handleDragStart(event: DragStartEvent) {
    const data = event.active.data.current
    if (data?.fromPalette) setActiveDrag({ kind: 'palette', blockType: data.blockType })
    else setActiveDrag({ kind: 'block', blockId: String(event.active.id) })
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveDrag(null)
    const { active, over } = event
    if (!over) return

    const overData = over.data.current as { container?: ContainerId } | undefined
    const container = overData?.container
    if (!container) return

    const activeData = active.data.current as { fromPalette?: boolean; blockType?: string; container?: ContainerId } | undefined

    if (activeData?.fromPalette && activeData.blockType) {
      const list = useSiteStore.getState().listFor(container)
      const overId = String(over.id)
      const index = list.includes(overId) ? list.indexOf(overId) : list.length
      addBlock(activeData.blockType as any, container, index)
      return
    }

    const blockId = String(active.id)
    if (blockId === String(over.id)) return
    const list = useSiteStore.getState().listFor(container)
    const overId = String(over.id)
    const index = list.includes(overId) ? list.indexOf(overId) : list.length
    moveBlock(blockId, container, index)
  }

  const activePaletteEntry =
    activeDrag?.kind === 'palette' ? PALETTE.find((p) => p.type === activeDrag.blockType) : null
  const activeBlock = activeDrag?.kind === 'block' ? blocks[activeDrag.blockId] : null

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="wm-app">
        <TopBar previewMode={previewMode} onTogglePreview={() => setPreviewMode((v) => !v)} />
        <div className="wm-body">
          {!previewMode && (
            <aside className="wm-sidebar-left">
              <PagesPanel />
              <BlockPalette />
            </aside>
          )}
          <main className="wm-main">{previewMode ? <PreviewPage /> : <Canvas />}</main>
          {!previewMode && (
            <aside className="wm-sidebar-right">
              <Inspector />
            </aside>
          )}
        </div>
      </div>
      <DragOverlay>
        {activePaletteEntry && (
          <div className="wm-palette-item wm-drag-preview">
            <span className="wm-palette-icon">{activePaletteEntry.icon}</span>
            <span>{activePaletteEntry.label}</span>
          </div>
        )}
        {activeBlock && <div className="wm-drag-preview wm-block-drag-preview">{activeBlock.type}</div>}
      </DragOverlay>
    </DndContext>
  )
}
