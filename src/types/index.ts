export type Align = 'left' | 'center' | 'right'

export interface HeroBlockData {
  id: string
  type: 'hero'
  heading: string
  subheading: string
  imageUrl: string
  buttonText: string
  buttonLink: string
  overlay: boolean
}

export interface HeadingBlockData {
  id: string
  type: 'heading'
  text: string
  level: 1 | 2 | 3
  align: Align
}

export interface TextBlockData {
  id: string
  type: 'text'
  html: string
  align: Align
}

export interface ImageBlockData {
  id: string
  type: 'image'
  url: string
  alt: string
  caption: string
  width: 'full' | 'contained'
}

export interface ButtonBlockData {
  id: string
  type: 'button'
  text: string
  link: string
  align: Align
  style: 'primary' | 'outline'
}

export interface SpacerBlockData {
  id: string
  type: 'spacer'
  height: number
}

export interface DividerBlockData {
  id: string
  type: 'divider'
}

export interface ColumnsBlockData {
  id: string
  type: 'columns'
  columns: 2 | 3
  columnIds: string[][]
}

export type Block =
  | HeroBlockData
  | HeadingBlockData
  | TextBlockData
  | ImageBlockData
  | ButtonBlockData
  | SpacerBlockData
  | DividerBlockData
  | ColumnsBlockData

export type BlockType = Block['type']

export interface Page {
  id: string
  title: string
  slug: string
  blockIds: string[]
}

export interface Site {
  id: string
  name: string
  pages: Page[]
  blocks: Record<string, Block>
}

/** A drop container is either the page root, or one column slot of a columns block. */
export type ContainerId = 'root' | `col:${string}:${number}`
