import type { TextBlockData } from '../../types'
import { RichText } from '../../components/RichText'

export function TextBlockView({
  block,
  editable,
  selected,
  onUpdate,
}: {
  block: TextBlockData
  editable: boolean
  selected: boolean
  onUpdate: (patch: Partial<TextBlockData>) => void
}) {
  return (
    <div className="wm-block-pad" style={{ textAlign: block.align }}>
      <RichText
        html={block.html}
        editable={editable}
        selected={selected}
        onChange={(html) => onUpdate({ html })}
        className="wm-text"
      />
    </div>
  )
}
