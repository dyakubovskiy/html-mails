import { computed, ref, watch } from 'vue'
import type {
  BlockDefinition,
  CanvasBlockInstance,
  CanvasState
} from '@/types/block'
import { loadCanvasState, saveCanvasState } from './useLocalStorage'
import { useBlockLibrary } from './useBlockLibrary'

const initialState = loadCanvasState()
const canvasBlocks = ref<CanvasBlockInstance[]>(initialState?.blocks ?? [])
const selectedInstanceId = ref<string | null>(
  canvasBlocks.value[0]?.instanceId ?? null
)

export function useCanvas() {
  const { getDefinition } = useBlockLibrary()

  const selectedBlock = computed<CanvasBlockInstance | null>(() => {
    return (
      canvasBlocks.value.find(
        (block: CanvasBlockInstance) =>
          block.instanceId === selectedInstanceId.value
      ) ?? null
    )
  })

  function createInstance(definition: BlockDefinition): CanvasBlockInstance {
    const props = Object.fromEntries(
      Object.entries(definition.props).map(([key, prop]) => [key, prop.default])
    ) as Record<string, string>

    return {
      instanceId:
        globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      blockId: definition.id,
      props
    }
  }

  function addBlock(definition: BlockDefinition): void {
    canvasBlocks.value.push(createInstance(definition))
    selectedInstanceId.value =
      canvasBlocks.value[canvasBlocks.value.length - 1]?.instanceId ?? null
  }

  function removeBlock(instanceId: string): void {
    const index = canvasBlocks.value.findIndex(
      (block: CanvasBlockInstance) => block.instanceId === instanceId
    )
    if (index === -1) {
      return
    }

    canvasBlocks.value.splice(index, 1)

    if (selectedInstanceId.value === instanceId) {
      selectedInstanceId.value =
        canvasBlocks.value[index]?.instanceId ??
        canvasBlocks.value[index - 1]?.instanceId ??
        null
    }
  }

  function moveBlock(fromIndex: number, toIndex: number): void {
    if (fromIndex === toIndex) {
      return
    }

    const [moved] = canvasBlocks.value.splice(fromIndex, 1)
    if (!moved) {
      return
    }

    canvasBlocks.value.splice(toIndex, 0, moved)
  }

  function selectBlock(instanceId: string | null): void {
    selectedInstanceId.value = instanceId
  }

  function clearCanvas(): void {
    canvasBlocks.value = []
    selectedInstanceId.value = null
  }

  function updateCanvasBlock(
    instanceId: string,
    propKey: string,
    value: string
  ): void {
    const target = canvasBlocks.value.find(
      (block: CanvasBlockInstance) => block.instanceId === instanceId
    )
    if (!target) {
      return
    }

    target.props[propKey] = value
  }

  watch(
    canvasBlocks,
    (blocks: CanvasBlockInstance[]) => {
      const state: CanvasState = {
        blocks,
        lastSaved: new Date().toISOString()
      }
      saveCanvasState(state)
    },
    { deep: true }
  )

  return {
    canvasBlocks,
    selectedInstanceId,
    selectedBlock,
    getDefinition,
    addBlock,
    removeBlock,
    moveBlock,
    selectBlock,
    clearCanvas,
    updateCanvasBlock
  }
}
