<script setup lang="ts">
import type { BlockDefinition, CanvasBlockInstance } from '@/types/block'

defineProps<{
  block: CanvasBlockInstance
  definition: BlockDefinition
  selected: boolean
}>()

defineEmits<{
  select: []
  remove: []
  moveUp: []
  moveDown: []
}>()

function renderTemplate(template: string, props: Record<string, string>): string {
  let html = template
  for (const [key, value] of Object.entries(props)) {
    html = html.replaceAll(`{{${key}}}`, value)
  }
  return html.replace(/{{\s*[^}]+\s*}}/g, '')
}
</script>

<template>
  <div class="canvas-block" :class="{ 'canvas-block--selected': selected }" @click="$emit('select')">
    <div class="canvas-block__controls">
      <button type="button" @click.stop="$emit('moveUp')">↑</button>
      <button type="button" @click.stop="$emit('moveDown')">↓</button>
      <button type="button" class="danger" @click.stop="$emit('remove')">🗑</button>
    </div>
    <div class="canvas-block__content" v-html="renderTemplate(definition.template, block.props)" />
  </div>
</template>

<style scoped>
.canvas-block {
  position: relative;
  border: 2px solid transparent;
}

.canvas-block:hover,
.canvas-block--selected {
  border-color: var(--color-primary);
}

.canvas-block__controls {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  gap: 4px;
  z-index: 2;
}

.canvas-block__controls button {
  width: 28px;
  height: 28px;
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.95);
  border-radius: 999px;
  cursor: pointer;
}

.danger {
  color: var(--color-danger);
}

.canvas-block__content {
  background: white;
}
</style>
