<script setup lang="ts">
import type { BlockDefinition } from '@/types/block'

defineProps<{
  block: BlockDefinition
}>()

defineEmits<{
  add: [block: BlockDefinition]
}>()
</script>

<template>
  <button class="block-card" type="button" @click="$emit('add', block)">
    <div class="block-card__thumb">{{ block.thumbnail }}</div>
    <div class="block-card__content">
      <div class="block-card__name">{{ block.name }}</div>
      <div class="block-card__category">{{ block.category }}</div>
    </div>
  </button>
</template>

<style scoped>
.block-card {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  cursor: pointer;
  text-align: left;
}

.block-card:hover {
  border-color: var(--color-border-hover);
  box-shadow: var(--shadow-sm);
}

.block-card__thumb {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: var(--color-surface-secondary);
  font-size: 20px;
}

.block-card__name {
  font-size: 14px;
  font-weight: 600;
}

.block-card__category {
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-secondary);
  text-transform: capitalize;
}
</style>
