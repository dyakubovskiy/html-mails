<script setup lang="ts">
import { computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import type { BlockDefinition, CanvasBlockInstance } from '@/types/block'
import CanvasBlock from './CanvasBlock.vue'
import CanvasEmpty from './CanvasEmpty.vue'

const props = defineProps<{
  blocks: CanvasBlockInstance[]
  getDefinition: (blockId: string) => BlockDefinition | undefined
  selectedInstanceId: string | null
}>()

const emit = defineEmits<{
  selectBlock: [instanceId: string | null]
  removeBlock: [instanceId: string]
  moveUp: [index: number]
  moveDown: [index: number]
  reorder: [blocks: CanvasBlockInstance[]]
}>()

const model = computed({
  get: () => props.blocks,
  set: (value: CanvasBlockInstance[]) => {
    emit('reorder', value)
  }
})
</script>

<template>
  <div class="email-canvas">
    <div class="email-canvas__frame">
      <CanvasEmpty v-if="!props.blocks.length" />
      <VueDraggable v-else class="email-canvas__list" v-model="model">
        <CanvasBlock
          v-for="(element, index) in model"
          :key="element.instanceId"
          :block="element"
          :definition="
            props.getDefinition(element.blockId) || {
              id: '',
              name: '',
              category: 'content',
              thumbnail: '',
              props: {},
              template: ''
            }
          "
          :selected="props.selectedInstanceId === element.instanceId"
          @select="emit('selectBlock', element.instanceId)"
          @remove="emit('removeBlock', element.instanceId)"
          @move-up="emit('moveUp', index)"
          @move-down="emit('moveDown', index)"
        />
      </VueDraggable>
    </div>
  </div>
</template>

<style scoped>
.email-canvas {
  min-height: 100%;
  padding: var(--spacing-xl);
  background: var(--color-bg);
}

.email-canvas__frame {
  width: min(100%, var(--canvas-email-width));
  margin: 0 auto;
  background: white;
  box-shadow: var(--shadow-md);
  min-height: 400px;
}

.email-canvas__list {
  min-height: 400px;
}
</style>
