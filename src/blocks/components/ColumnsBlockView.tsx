import type { ColumnsBlockData } from '../../types'
import { BlockList } from '../../editor/BlockList'
import { BlockRenderer } from '../BlockRenderer'
import { useSiteStore } from '../../store/siteStore'

export function ColumnsBlockView({ block, editable }: { block: ColumnsBlockData; editable: boolean }) {
  const blocks = useSiteStore((s) => s.site.blocks)

  return (
    <div className="wm-block-pad wm-columns" style={{ gridTemplateColumns: `repeat(${block.columns}, 1fr)` }}>
      {block.columnIds.map((ids, i) =>
        editable ? (
          <div className="wm-column" key={i}>
            <BlockList container={`col:${block.id}:${i}` as const} ids={ids} emptyHint="Drop blocks in this column" />
          </div>
        ) : (
          <div className="wm-column" key={i}>
            {ids.map((id) => {
              const child = blocks[id]
              return child ? (
                <BlockRenderer key={id} block={child} editable={false} selected={false} onUpdate={() => {}} />
              ) : null
            })}
          </div>
        )
      )}
    </div>
  )
}
