import { useEffect, useRef } from 'react'

interface Props {
  value: string
  onChange: (value: string) => void
  editable: boolean
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3'
  className?: string
  style?: React.CSSProperties
  placeholder?: string
}

/** A plain-text (no rich formatting) contentEditable field that only commits to the store on blur, so typing never fights external re-renders. */
export function EditableText({ value, onChange, editable, as = 'div', className, style, placeholder }: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const lastCommitted = useRef(value)

  useEffect(() => {
    if (ref.current && value !== lastCommitted.current && document.activeElement !== ref.current) {
      ref.current.textContent = value
      lastCommitted.current = value
    }
  }, [value])

  const Tag = as as any

  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      contentEditable={editable}
      suppressContentEditableWarning
      data-placeholder={placeholder}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        const text = e.currentTarget.textContent ?? ''
        lastCommitted.current = text
        if (text !== value) onChange(text)
      }}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && as !== 'div') {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).blur()
        }
      }}
    >
      {value}
    </Tag>
  )
}
