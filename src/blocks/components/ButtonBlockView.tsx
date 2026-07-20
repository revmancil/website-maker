import type { ButtonBlockData } from '../../types'
import { EditableText } from '../../components/EditableText'

export function ButtonBlockView({
  block,
  editable,
  onUpdate,
}: {
  block: ButtonBlockData
  editable: boolean
  selected: boolean
  onUpdate: (patch: Partial<ButtonBlockData>) => void
}) {
  return (
    <div className="wm-block-pad" style={{ textAlign: block.align }}>
      <span className={`wm-btn wm-btn-${block.style}`}>
        <EditableText as="span" value={block.text} editable={editable} onChange={(text) => onUpdate({ text })} />
      </span>
    </div>
  )
}
