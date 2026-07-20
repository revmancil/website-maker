import type { HeadingBlockData } from '../../types'
import { EditableText } from '../../components/EditableText'

export function HeadingBlockView({
  block,
  editable,
  onUpdate,
}: {
  block: HeadingBlockData
  editable: boolean
  selected: boolean
  onUpdate: (patch: Partial<HeadingBlockData>) => void
}) {
  const Tag = (`h${block.level}` as 'h1' | 'h2' | 'h3')
  return (
    <div className="wm-block-pad" style={{ textAlign: block.align }}>
      <EditableText
        as={Tag}
        className={`wm-heading wm-heading-${block.level}`}
        value={block.text}
        editable={editable}
        onChange={(text) => onUpdate({ text })}
      />
    </div>
  )
}
