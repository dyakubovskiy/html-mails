<script setup lang="ts">
import { computed, ref } from 'vue'

defineProps<{
  loading?: boolean
  error?: string | null
  success?: string | null
}>()

const open = ref(false)
const rawJson = ref('')
const example = computed(() => `[
  {
    "id": "my-promo-banner",
    "name": "Промо баннер",
    "category": "content",
    "thumbnail": "🎯",
    "props": {
      "title": {
        "type": "text",
        "label": "Заголовок",
        "default": "Специальное предложение"
      }
    },
    "template": "<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\"><tr><td style=\"padding:40px;text-align:center;\">{{title}}</td></tr></table>"
  }
]`)

defineEmits<{
  import: [raw: string]
}>()
</script>

<template>
  <section class="json-import">
    <button class="json-import__toggle" type="button" @click="open = !open">
      Добавить свои блоки
    </button>

    <div v-if="open" class="json-import__body">
      <textarea v-model="rawJson" class="json-import__textarea" rows="10" placeholder="Вставьте JSON блоков" />
      <div class="json-import__actions">
        <button class="json-import__button" type="button" @click="$emit('import', rawJson)">
          Импортировать
        </button>
        <a class="json-import__example" href="#" @click.prevent="rawJson = example">Смотреть пример</a>
      </div>
      <div v-if="error" class="json-import__message json-import__message--error">{{ error }}</div>
      <div v-if="success" class="json-import__message json-import__message--success">{{ success }}</div>
    </div>
  </section>
</template>

<style scoped>
.json-import {
  border-top: 1px solid var(--color-border);
  padding-top: var(--spacing-lg);
}

.json-import__toggle,
.json-import__button {
  width: 100%;
  height: 36px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-surface-secondary);
  cursor: pointer;
}

.json-import__body {
  margin-top: var(--spacing-md);
}

.json-import__textarea {
  width: 100%;
  padding: 10px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  resize: vertical;
}

.json-import__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

.json-import__example {
  font-size: 12px;
  color: var(--color-primary);
}

.json-import__message {
  margin-top: var(--spacing-sm);
  font-size: 12px;
}

.json-import__message--error {
  color: var(--color-danger);
}

.json-import__message--success {
  color: var(--color-success);
}
</style>
