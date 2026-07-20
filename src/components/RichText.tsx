import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import { useEffect } from 'react'

interface Props {
  html: string
  onChange: (html: string) => void
  editable: boolean
  selected: boolean
  className?: string
}

export function RichText({ html, onChange, editable, selected, className }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: false }),
      Link.configure({ openOnClick: false, autolink: true }),
    ],
    content: html,
    editable,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: { class: className ?? '' },
    },
  })

  useEffect(() => {
    if (editor && !editor.isFocused && editor.getHTML() !== html) {
      editor.commands.setContent(html, { emitUpdate: false })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [html])

  useEffect(() => {
    editor?.setEditable(editable)
  }, [editable, editor])

  if (!editor) return null

  return (
    <div className="rich-text-wrap">
      {selected && editable && (
        <div className="rich-text-toolbar" onMouseDown={(e) => e.preventDefault()}>
          <button className={editor.isActive('bold') ? 'active' : ''} onClick={() => editor.chain().focus().toggleBold().run()}>
            B
          </button>
          <button className={editor.isActive('italic') ? 'active' : ''} onClick={() => editor.chain().focus().toggleItalic().run()}>
            I
          </button>
          <button
            className={editor.isActive('bulletList') ? 'active' : ''}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            • List
          </button>
          <button
            className={editor.isActive('link') ? 'active' : ''}
            onClick={() => {
              const url = window.prompt('Link URL', editor.getAttributes('link').href ?? 'https://')
              if (url === null) return
              if (url === '') editor.chain().focus().unsetLink().run()
              else editor.chain().focus().setLink({ href: url }).run()
            }}
          >
            Link
          </button>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  )
}
