<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

defineProps<{
  open: boolean
  html: string
}>()

const emit = defineEmits<{
  close: []
  download: []
}>()

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="preview-modal">
      <div class="preview-modal__backdrop" @click="$emit('close')" />
      <div class="preview-modal__panel">
        <div class="preview-modal__header">
          <strong>Предпросмотр</strong>
          <div class="preview-modal__actions">
            <button type="button" @click="$emit('download')">
              Скачать HTML
            </button>
            <button type="button" @click="$emit('close')">Закрыть</button>
          </div>
        </div>
        <iframe
          class="preview-modal__frame"
          :srcdoc="html"
          title="Email preview"
        />
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.preview-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
}

.preview-modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(17, 24, 39, 0.72);
}

.preview-modal__panel {
  position: absolute;
  inset: 5vh 5vw;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  display: grid;
  grid-template-rows: auto 1fr;
}

.preview-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
}

.preview-modal__actions {
  display: flex;
  gap: 8px;
}

.preview-modal__frame {
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
