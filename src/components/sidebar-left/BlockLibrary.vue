<script setup lang="ts">
import { computed, ref } from 'vue'
import type { BlockDefinition } from '@/types/block'
import BlockCard from './BlockCard.vue'
import JsonImport from './JsonImport.vue'
import { useBlockLibrary } from '@/composables/useBlockLibrary'
import { parseAndValidate } from '@/composables/useJsonImport'

const search = ref('')
const importError = ref<string | null>(null)
const importSuccess = ref<string | null>(null)
const { groupedBlocks, allBlocks, addCustomBlocks } = useBlockLibrary()

const emit = defineEmits<{
  'add-block': [block: BlockDefinition]
}>()

const filteredGroups = computed(() => {
  const query = search.value.trim().toLowerCase()
  const groups = groupedBlocks.value

  if (!query) {
    return groups
  }

  return {
    layout: groups.layout.filter((block) =>
      block.name.toLowerCase().includes(query)
    ),
    content: groups.content.filter((block) =>
      block.name.toLowerCase().includes(query)
    ),
    media: groups.media.filter((block) =>
      block.name.toLowerCase().includes(query)
    ),
    utility: groups.utility.filter((block) =>
      block.name.toLowerCase().includes(query)
    )
  }
})

function handleImport(raw: string): void {
  const existingIds = new Set(allBlocks.value.map((block) => block.id))
  const result = parseAndValidate(raw, existingIds)

  if (!result.success || !result.blocks) {
    importError.value = result.error ?? 'Не удалось импортировать блоки.'
    importSuccess.value = null
    return
  }

  addCustomBlocks(result.blocks)
  importError.value = null
  importSuccess.value = `Добавлено блоков: ${result.blocks.length}`
}
</script>

<template>
  <div class="block-library">
    <div class="block-library__header">
      <h2 class="block-library__title">Библиотека блоков</h2>
      <input
        v-model="search"
        class="block-library__search"
        type="text"
        placeholder="Поиск"
      />
    </div>

    <div class="block-library__groups">
      <section
        v-for="(blocks, category) in filteredGroups"
        :key="category"
        class="block-library__group"
      >
        <h3 class="block-library__group-title">{{ category }}</h3>
        <div class="block-library__list">
          <BlockCard
            v-for="block in blocks"
            :key="block.id"
            :block="block"
            @add="emit('add-block', block)"
          />
        </div>
      </section>
    </div>

    <JsonImport
      :error="importError"
      :success="importSuccess"
      @import="handleImport"
    />
  </div>
</template>

<style scoped>
.block-library {
  height: 100%;
  padding: var(--spacing-lg);
  overflow: auto;
}

.block-library__header {
  display: grid;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}

.block-library__title {
  margin: 0;
  font-size: 16px;
}

.block-library__search {
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.block-library__group {
  margin-bottom: var(--spacing-lg);
}

.block-library__group-title {
  margin: 0 0 var(--spacing-sm);
  font-size: 12px;
  color: var(--color-text-secondary);
  text-transform: uppercase;
}

.block-library__list {
  display: grid;
  gap: var(--spacing-sm);
}
</style>
