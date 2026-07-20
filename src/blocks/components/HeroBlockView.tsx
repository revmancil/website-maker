import type { HeroBlockData } from '../../types'
import { EditableText } from '../../components/EditableText'

export function HeroBlockView({
  block,
  editable,
  onUpdate,
}: {
  block: HeroBlockData
  editable: boolean
  selected: boolean
  onUpdate: (patch: Partial<HeroBlockData>) => void
}) {
  return (
    <section
      className="wm-hero"
      style={{
        backgroundImage: block.imageUrl ? `url(${block.imageUrl})` : undefined,
      }}
    >
      {block.overlay && <div className="wm-hero-overlay" />}
      <div className="wm-hero-content">
        <EditableText
          as="h1"
          className="wm-hero-heading"
          value={block.heading}
          editable={editable}
          onChange={(heading) => onUpdate({ heading })}
        />
        <EditableText
          as="div"
          className="wm-hero-sub"
          value={block.subheading}
          editable={editable}
          onChange={(subheading) => onUpdate({ subheading })}
        />
        <span className="wm-btn wm-btn-primary">
          <EditableText
            as="span"
            value={block.buttonText}
            editable={editable}
            onChange={(buttonText) => onUpdate({ buttonText })}
          />
        </span>
      </div>
    </section>
  )
}
