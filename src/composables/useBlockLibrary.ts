import { computed, ref } from 'vue'
import type { BlockDefinition } from '@/types/block'
import { defaultBlocks } from '@/blocks/default'
import { loadCustomBlocksState, saveCustomBlocksState } from './useLocalStorage'

const storedCustomBlocks = loadCustomBlocksState()
const initialCustomBlocks = Array.isArray(storedCustomBlocks)
  ? (storedCustomBlocks as BlockDefinition[])
  : []

const allBlocks = ref<BlockDefinition[]>([
  ...defaultBlocks,
  ...initialCustomBlocks
])

export function useBlockLibrary() {
  const defaultIds = new Set(
    defaultBlocks.map((block: BlockDefinition) => block.id)
  )

  const groupedBlocks = computed(() => {
    const groups: Record<BlockDefinition['category'], BlockDefinition[]> = {
      layout: [],
      content: [],
      media: [],
      utility: []
    }

    for (const block of allBlocks.value) {
      switch (block.category) {
        case 'layout':
          groups.layout.push(block)
          break
        case 'content':
          groups.content.push(block)
          break
        case 'media':
          groups.media.push(block)
          break
        case 'utility':
          groups.utility.push(block)
          break
      }
    }

    return groups
  })

  function addCustomBlocks(blocks: BlockDefinition[]): void {
    const next = [...allBlocks.value]

    for (const block of blocks) {
      const existingIndex = next.findIndex(
        (item: BlockDefinition) => item.id === block.id
      )
      if (existingIndex >= 0) {
        next.splice(existingIndex, 1, block)
      } else {
        next.push(block)
      }
    }

    allBlocks.value = next
    saveCustomBlocksState(
      next.filter((block: BlockDefinition) => !defaultIds.has(block.id))
    )
  }

  function removeCustomBlock(blockId: string): void {
    if (defaultIds.has(blockId)) {
      return
    }

    allBlocks.value = allBlocks.value.filter(
      (block: BlockDefinition) => block.id !== blockId
    )
    saveCustomBlocksState(
      allBlocks.value.filter(
        (block: BlockDefinition) => !defaultIds.has(block.id)
      )
    )
  }

  function getDefinition(blockId: string): BlockDefinition | undefined {
    return allBlocks.value.find(
      (block: BlockDefinition) => block.id === blockId
    )
  }

  return {
    allBlocks,
    groupedBlocks,
    addCustomBlocks,
    removeCustomBlock,
    getDefinition
  }
}
