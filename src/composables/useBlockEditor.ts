import type { CanvasBlockInstance } from '@/types/block'
import { useCanvas } from './useCanvas'

export function useBlockEditor() {
  const { updateCanvasBlock } = useCanvas()

  function updateProp(instanceId: string, propKey: string, value: string): void {
    updateCanvasBlock(instanceId, propKey, value)
  }

  function updateBlock(block: CanvasBlockInstance, propKey: string, value: string): void {
    updateProp(block.instanceId, propKey, value)
  }

  return {
    updateProp,
    updateBlock
  }
}
