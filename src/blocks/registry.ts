import { nanoid } from 'nanoid'
import type { Block, BlockType } from '../types'

export interface PaletteEntry {
  type: BlockType
  label: string
  icon: string
  description: string
}

export const PALETTE: PaletteEntry[] = [
  { type: 'hero', label: 'Hero', icon: '🖼️', description: 'Full-width banner with heading & button' },
  { type: 'heading', label: 'Heading', icon: '🔤', description: 'Section title' },
  { type: 'text', label: 'Text', icon: '📝', description: 'Rich text paragraph' },
  { type: 'image', label: 'Image', icon: '🌄', description: 'Single image with caption' },
  { type: 'button', label: 'Button', icon: '🔘', description: 'Call-to-action link' },
  { type: 'columns', label: 'Columns', icon: '▥', description: 'Multi-column layout' },
  { type: 'spacer', label: 'Spacer', icon: '↕️', description: 'Vertical spacing' },
  { type: 'divider', label: 'Divider', icon: '➖', description: 'Horizontal rule' },
]

export function createBlock(type: BlockType): Block {
  const id = nanoid(8)
  switch (type) {
    case 'hero':
      return {
        id,
        type,
        heading: 'Your headline goes here',
        subheading: 'A short supporting line that explains what this site is about.',
        imageUrl: '',
        buttonText: 'Learn more',
        buttonLink: '#',
        overlay: true,
      }
    case 'heading':
      return { id, type, text: 'Section heading', level: 2, align: 'left' }
    case 'text':
      return { id, type, html: '<p>Click to edit this text. Select it to add bold, italic, or links.</p>', align: 'left' }
    case 'image':
      return { id, type, url: '', alt: '', caption: '', width: 'full' }
    case 'button':
      return { id, type, text: 'Click me', link: '#', align: 'left', style: 'primary' }
    case 'spacer':
      return { id, type, height: 48 }
    case 'divider':
      return { id, type }
    case 'columns':
      return { id, type, columns: 2, columnIds: [[], []] }
  }
}
