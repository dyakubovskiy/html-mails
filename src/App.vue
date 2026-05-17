<script setup lang="ts">
import { computed, ref } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BlockLibrary from '@/components/sidebar-left/BlockLibrary.vue'
import EmailCanvas from '@/components/canvas/EmailCanvas.vue'
import BlockEditor from '@/components/sidebar-right/BlockEditor.vue'
import PreviewModal from '@/components/modals/PreviewModal.vue'
import { useCanvas } from '@/composables/useCanvas'
import { downloadHtml, generateHtml } from '@/composables/useHtmlExport'

const {
  canvasBlocks,
  selectedBlock,
  selectedInstanceId,
  getDefinition,
  addBlock,
  removeBlock,
  moveBlock,
  selectBlock,
  updateCanvasBlock
} = useCanvas()
const previewOpen = ref(false)

const previewHtml = computed(() =>
  generateHtml(canvasBlocks.value, getDefinition)
)
const canDownload = computed(() => canvasBlocks.value.length > 0)

function handlePreview(): void {
  previewOpen.value = true
}

function handleDownload(): void {
  if (!canDownload.value) {
    return
  }

  downloadHtml(previewHtml.value)
}

function reorderBlocks(nextBlocks: typeof canvasBlocks.value): void {
  canvasBlocks.value = nextBlocks
}

function moveUp(index: number): void {
  if (index <= 0) {
    return
  }

  moveBlock(index, index - 1)
}

function moveDown(index: number): void {
  if (index >= canvasBlocks.value.length - 1) {
    return
  }

  moveBlock(index, index + 1)
}

function handleClosePreview(): void {
  previewOpen.value = false
}
</script>

<template>
  <div class="app-shell">
    <AppHeader
      :preview-disabled="!canDownload"
      @preview="handlePreview"
      @download="handleDownload"
    />

    <AppLayout>
      <template #left>
        <BlockLibrary @add-block="addBlock" />
      </template>

      <template #center>
        <EmailCanvas
          :blocks="canvasBlocks"
          :get-definition="getDefinition"
          :selected-instance-id="selectedInstanceId"
          @select-block="selectBlock"
          @remove-block="removeBlock"
          @move-up="moveUp"
          @move-down="moveDown"
          @reorder="reorderBlocks"
        />
      </template>

      <template #right>
        <BlockEditor
          :selected-block="selectedBlock"
          :definition="
            selectedBlock ? getDefinition(selectedBlock.blockId) : undefined
          "
          @update-prop="updateCanvasBlock"
        />
      </template>
    </AppLayout>

    <PreviewModal
      :open="previewOpen"
      :html="previewHtml"
      @close="handleClosePreview"
      @download="handleDownload"
    />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-rows: var(--header-height) 1fr;
}
</style>
