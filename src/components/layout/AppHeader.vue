<script setup lang="ts">
defineProps<{
  previewDisabled: boolean
}>()

defineEmits<{
  preview: []
  download: []
}>()
</script>

<template>
  <header class="app-header">
    <div class="brand">
      <div class="brand__icon">✉️</div>
      <div>
        <div class="brand__title">Email Constructor</div>
        <div class="brand__subtitle">MVP для сборки email-писем</div>
      </div>
    </div>

    <div class="actions">
      <button class="button button--secondary" type="button" @click="$emit('preview')">
        Предпросмотр
      </button>
      <button
        class="button button--primary"
        type="button"
        :disabled="previewDisabled"
        :title="previewDisabled ? 'Добавьте хотя бы один блок' : 'Скачать email.html'"
        @click="$emit('download')"
      >
        Скачать HTML
      </button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--spacing-xl);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.brand__icon {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: rgba(99, 102, 241, 0.1);
}

.brand__title {
  font-size: 16px;
  font-weight: 700;
}

.brand__subtitle {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.actions {
  display: flex;
  gap: var(--spacing-sm);
}

.button {
  height: 36px;
  padding: 0 14px;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
}

.button--secondary {
  background: var(--color-surface-secondary);
  border-color: var(--color-border);
}

.button--primary {
  background: var(--color-primary);
  color: white;
}

.button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
