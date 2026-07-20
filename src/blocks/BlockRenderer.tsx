import type { Block } from '../types'
import { HeroBlockView } from './components/HeroBlockView'
import { HeadingBlockView } from './components/HeadingBlockView'
import { TextBlockView } from './components/TextBlockView'
import { ImageBlockView } from './components/ImageBlockView'
import { ButtonBlockView } from './components/ButtonBlockView'
import { SpacerBlockView } from './components/SpacerBlockView'
import { DividerBlockView } from './components/DividerBlockView'
import { ColumnsBlockView } from './components/ColumnsBlockView'

export function BlockRenderer({
  block,
  editable,
  selected,
  onUpdate,
}: {
  block: Block
  editable: boolean
  selected: boolean
  onUpdate: (patch: Partial<Block>) => void
}) {
  switch (block.type) {
    case 'hero':
      return <HeroBlockView block={block} editable={editable} selected={selected} onUpdate={onUpdate as any} />
    case 'heading':
      return <HeadingBlockView block={block} editable={editable} selected={selected} onUpdate={onUpdate as any} />
    case 'text':
      return <TextBlockView block={block} editable={editable} selected={selected} onUpdate={onUpdate as any} />
    case 'image':
      return <ImageBlockView block={block} editable={editable} selected={selected} onUpdate={onUpdate as any} />
    case 'button':
      return <ButtonBlockView block={block} editable={editable} selected={selected} onUpdate={onUpdate as any} />
    case 'spacer':
      return <SpacerBlockView block={block} editable={editable} selected={selected} onUpdate={onUpdate as any} />
    case 'divider':
      return <DividerBlockView />
    case 'columns':
      return <ColumnsBlockView block={block} editable={editable} />
  }
}
