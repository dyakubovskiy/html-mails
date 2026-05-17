<script setup lang="ts">
import type {
  BlockDefinition,
  CanvasBlockInstance,
  PropType
} from '@/types/block'
import PropText from './PropText.vue'
import PropColor from './PropColor.vue'
import PropImage from './PropImage.vue'

defineProps<{
  selectedBlock: CanvasBlockInstance | null
  definition: BlockDefinition | undefined
}>()

defineEmits<{
  updateProp: [instanceId: string, propKey: string, value: string]
}>()

function resolveComponent(type: PropType) {
  if (type === 'text') return PropText
  if (type === 'color') return PropColor
  return PropImage
}
</script>

<template>
  <div class="block-editor">
    <template v-if="selectedBlock && definition">
      <h2 class="block-editor__title">{{ definition.name }}</h2>
      <div class="block-editor__fields">
        <div v-for="(prop, propKey) in definition.props" :key="propKey">
          <component
            :is="resolveComponent(prop.type)"
            :label="prop.label"
            :model-value="selectedBlock.props[propKey] ?? prop.default"
            :placeholder="prop.placeholder"
            @update:modelValue="
              $emit('updateProp', selectedBlock.instanceId, propKey, $event)
            "
          />
        </div>
      </div>
    </template>

    <div v-else class="block-editor__empty">
      Выберите блок для редактирования
    </div>
  </div>
</template>

<style scoped>
.block-editor {
  height: 100%;
  padding: var(--spacing-lg);
  overflow: auto;
}

.block-editor__title {
  margin: 0 0 var(--spacing-lg);
  font-size: 16px;
}

.block-editor__fields {
  display: grid;
  gap: var(--spacing-md);
}

.block-editor__empty {
  color: var(--color-text-placeholder);
  padding: 24px 0;
}
</style>
