import type { SpacerBlockData } from '../../types'

export function SpacerBlockView({ block, editable }: { block: SpacerBlockData; editable: boolean; selected: boolean; onUpdate: (patch: Partial<SpacerBlockData>) => void }) {
  return (
    <div className="wm-spacer" style={{ height: block.height }}>
      {editable && <span className="wm-spacer-label">Spacer · {block.height}px</span>}
    </div>
  )
}
