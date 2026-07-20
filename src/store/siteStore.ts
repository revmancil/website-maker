import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { Block, BlockType, ContainerId, Page, Site } from '../types'
import { createBlock } from '../blocks/registry'

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'page'
  )
}

function defaultSite(): Site {
  const homeId = nanoid(8)
  return {
    id: nanoid(8),
    name: 'My Site',
    pages: [{ id: homeId, title: 'Home', slug: '', blockIds: [] }],
    blocks: {},
  }
}

/** Reads the ordered id list a container currently holds. */
function getContainerList(site: Site, page: Page, container: ContainerId): string[] {
  if (container === 'root') return page.blockIds
  const [, blockId, colIndexStr] = container.split(':')
  const colIndex = Number(colIndexStr)
  const block = site.blocks[blockId]
  if (block?.type === 'columns') return block.columnIds[colIndex] ?? []
  return []
}

/** Returns a copy of `site` with `container`'s id list replaced by `ids`. */
function setContainerList(site: Site, page: Page, container: ContainerId, ids: string[]): Site {
  if (container === 'root') {
    return {
      ...site,
      pages: site.pages.map((p) => (p.id === page.id ? { ...p, blockIds: ids } : p)),
    }
  }
  const [, blockId, colIndexStr] = container.split(':')
  const colIndex = Number(colIndexStr)
  const block = site.blocks[blockId]
  if (block?.type !== 'columns') return site
  const columnIds = block.columnIds.map((c, i) => (i === colIndex ? ids : c))
  return { ...site, blocks: { ...site.blocks, [blockId]: { ...block, columnIds } } }
}

function findContainerOf(site: Site, page: Page, blockId: string): ContainerId | null {
  if (page.blockIds.includes(blockId)) return 'root'
  for (const b of Object.values(site.blocks)) {
    if (b.type === 'columns') {
      for (let i = 0; i < b.columnIds.length; i++) {
        if (b.columnIds[i].includes(blockId)) return `col:${b.id}:${i}` as ContainerId
      }
    }
  }
  return null
}

/** Recursively collects a block id and, if it's a columns block, every id nested inside it. */
function collectDescendantIds(site: Site, blockId: string): string[] {
  const block = site.blocks[blockId]
  if (!block) return [blockId]
  const ids = [blockId]
  if (block.type === 'columns') {
    for (const col of block.columnIds) {
      for (const childId of col) ids.push(...collectDescendantIds(site, childId))
    }
  }
  return ids
}

interface HistoryEntry {
  site: Site
}

interface SiteState {
  site: Site
  selectedPageId: string
  selectedBlockId: string | null
  past: HistoryEntry[]
  future: HistoryEntry[]

  currentPage: () => Page

  setSiteName: (name: string) => void
  addPage: (title: string) => void
  removePage: (pageId: string) => void
  renamePage: (pageId: string, title: string) => void
  reorderPages: (fromIndex: number, toIndex: number) => void
  selectPage: (pageId: string) => void
  selectBlock: (blockId: string | null) => void

  addBlock: (type: BlockType, container: ContainerId, index: number) => string
  updateBlock: (blockId: string, patch: Partial<Block>) => void
  removeBlock: (blockId: string) => void
  duplicateBlock: (blockId: string) => void
  moveBlock: (blockId: string, toContainer: ContainerId, toIndex: number) => void
  containerOf: (blockId: string) => ContainerId | null
  listFor: (container: ContainerId) => string[]

  undo: () => void
  redo: () => void

  loadSite: (site: Site) => void
  resetSite: () => void
}

const HISTORY_LIMIT = 50

export const useSiteStore = create<SiteState>()(
  persist(
    (set, get) => {
      function commit(mutate: (site: Site) => Site) {
        set((state) => ({
          site: mutate(state.site),
          past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
          future: [],
        }))
      }

      return {
        site: defaultSite(),
        selectedPageId: '',
        selectedBlockId: null,
        past: [],
        future: [],

        currentPage: () => {
          const { site, selectedPageId } = get()
          return site.pages.find((p) => p.id === selectedPageId) ?? site.pages[0]
        },

        setSiteName: (name) => commit((site) => ({ ...site, name })),

        addPage: (title) =>
          set((state) => {
            const id = nanoid(8)
            const page: Page = { id, title, slug: slugify(title), blockIds: [] }
            return {
              site: { ...state.site, pages: [...state.site.pages, page] },
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: [],
              selectedPageId: id,
              selectedBlockId: null,
            }
          }),

        removePage: (pageId) =>
          set((state) => {
            if (state.site.pages.length <= 1) return state
            const pages = state.site.pages.filter((p) => p.id !== pageId)
            const selectedPageId = state.selectedPageId === pageId ? pages[0].id : state.selectedPageId
            return {
              site: { ...state.site, pages },
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: [],
              selectedPageId,
            }
          }),

        renamePage: (pageId, title) =>
          commit((site) => ({
            ...site,
            pages: site.pages.map((p) => (p.id === pageId ? { ...p, title, slug: slugify(title) } : p)),
          })),

        reorderPages: (fromIndex, toIndex) =>
          commit((site) => {
            const pages = [...site.pages]
            const [moved] = pages.splice(fromIndex, 1)
            pages.splice(toIndex, 0, moved)
            return { ...site, pages }
          }),

        selectPage: (pageId) => set({ selectedPageId: pageId, selectedBlockId: null }),
        selectBlock: (blockId) => set({ selectedBlockId: blockId }),

        addBlock: (type, container, index) => {
          const block = createBlock(type)
          set((state) => {
            const page = state.site.pages.find((p) => p.id === state.selectedPageId)!
            const list = getContainerList(state.site, page, container)
            const nextList = [...list]
            nextList.splice(index, 0, block.id)
            let nextSite: Site = { ...state.site, blocks: { ...state.site.blocks, [block.id]: block } }
            nextSite = setContainerList(nextSite, page, container, nextList)
            return {
              site: nextSite,
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: [],
              selectedBlockId: block.id,
            }
          })
          return block.id
        },

        updateBlock: (blockId, patch) =>
          commit((site) => ({
            ...site,
            blocks: { ...site.blocks, [blockId]: { ...site.blocks[blockId], ...patch } as Block },
          })),

        removeBlock: (blockId) =>
          set((state) => {
            const page = state.site.pages.find((p) => p.id === state.selectedPageId)!
            const container = findContainerOf(state.site, page, blockId)
            if (!container) return state
            const list = getContainerList(state.site, page, container).filter((id) => id !== blockId)
            let nextSite = setContainerList(state.site, page, container, list)
            const toDelete = collectDescendantIds(nextSite, blockId)
            const blocks = { ...nextSite.blocks }
            for (const id of toDelete) delete blocks[id]
            nextSite = { ...nextSite, blocks }
            return {
              site: nextSite,
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: [],
              selectedBlockId: state.selectedBlockId === blockId ? null : state.selectedBlockId,
            }
          }),

        duplicateBlock: (blockId) =>
          set((state) => {
            const page = state.site.pages.find((p) => p.id === state.selectedPageId)!
            const container = findContainerOf(state.site, page, blockId)
            if (!container) return state
            const original = state.site.blocks[blockId]
            const copy: Block = { ...original, id: nanoid(8) }
            const list = getContainerList(state.site, page, container)
            const idx = list.indexOf(blockId)
            const nextList = [...list]
            nextList.splice(idx + 1, 0, copy.id)
            let nextSite: Site = { ...state.site, blocks: { ...state.site.blocks, [copy.id]: copy } }
            nextSite = setContainerList(nextSite, page, container, nextList)
            return {
              site: nextSite,
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: [],
              selectedBlockId: copy.id,
            }
          }),

        moveBlock: (blockId, toContainer, toIndex) =>
          set((state) => {
            const page = state.site.pages.find((p) => p.id === state.selectedPageId)!
            const fromContainer = findContainerOf(state.site, page, blockId)
            if (!fromContainer) return state

            const fromList = getContainerList(state.site, page, fromContainer).filter((id) => id !== blockId)
            let nextSite = setContainerList(state.site, page, fromContainer, fromList)
            const refreshedPage = nextSite.pages.find((p) => p.id === page.id)!

            const toList = getContainerList(nextSite, refreshedPage, toContainer)
            const clampedIndex = Math.max(0, Math.min(toIndex, toList.length))
            const nextToList = [...toList]
            nextToList.splice(clampedIndex, 0, blockId)
            nextSite = setContainerList(nextSite, refreshedPage, toContainer, nextToList)

            return {
              site: nextSite,
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: [],
            }
          }),

        containerOf: (blockId) => {
          const { site, currentPage } = get()
          return findContainerOf(site, currentPage(), blockId)
        },

        listFor: (container) => {
          const { site, currentPage } = get()
          return getContainerList(site, currentPage(), container)
        },

        undo: () =>
          set((state) => {
            if (state.past.length === 0) return state
            const previous = state.past[state.past.length - 1]
            return {
              site: previous.site,
              past: state.past.slice(0, -1),
              future: [{ site: state.site }, ...state.future].slice(0, HISTORY_LIMIT),
            }
          }),

        redo: () =>
          set((state) => {
            if (state.future.length === 0) return state
            const next = state.future[0]
            return {
              site: next.site,
              past: [...state.past, { site: state.site }].slice(-HISTORY_LIMIT),
              future: state.future.slice(1),
            }
          }),

        loadSite: (site) =>
          set({ site, selectedPageId: site.pages[0]?.id ?? '', selectedBlockId: null, past: [], future: [] }),

        resetSite: () => {
          const site = defaultSite()
          set({ site, selectedPageId: site.pages[0].id, selectedBlockId: null, past: [], future: [] })
        },
      }
    },
    {
      name: 'website-maker-site',
      partialize: (state) => ({ site: state.site, selectedPageId: state.selectedPageId }),
      onRehydrateStorage: () => (state) => {
        if (state && !state.selectedPageId && state.site.pages.length) {
          state.selectedPageId = state.site.pages[0].id
        }
      },
    }
  )
)
