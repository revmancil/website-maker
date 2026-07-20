import type { ImageBlockData } from '../../types'
import { EditableText } from '../../components/EditableText'

export function ImageBlockView({
  block,
  editable,
  selected,
  onUpdate,
}: {
  block: ImageBlockData
  editable: boolean
  selected: boolean
  onUpdate: (patch: Partial<ImageBlockData>) => void
}) {
  return (
    <figure className={`wm-block-pad wm-image wm-image-${block.width}`}>
      {block.url ? (
        <img src={block.url} alt={block.alt} />
      ) : (
        <div className="wm-image-placeholder">
          <span>🌄 No image set</span>
          {editable && selected && <p>Set the image URL in the panel on the right.</p>}
        </div>
      )}
      {(block.caption || editable) && (
        <figcaption>
          <EditableText
            as="span"
            value={block.caption}
            editable={editable}
            placeholder="Add a caption…"
            onChange={(caption) => onUpdate({ caption })}
          />
        </figcaption>
      )}
    </figure>
  )
}
