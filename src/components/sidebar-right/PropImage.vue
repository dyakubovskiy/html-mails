<script setup lang="ts">
defineProps<{
  modelValue: string
  label: string
  placeholder?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label class="prop-field">
    <span class="prop-field__label">{{ label }}</span>
    <input
      class="prop-field__control"
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      @input="
        $emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
    />
    <div class="prop-image-preview">
      <img v-if="modelValue" :src="modelValue" :alt="label" />
      <div v-else class="prop-image-preview__empty">Нет превью</div>
    </div>
  </label>
</template>

<style scoped>
.prop-field {
  display: grid;
  gap: 6px;
}

.prop-field__label {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.prop-field__control {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.prop-image-preview {
  min-height: 120px;
  display: grid;
  place-items: center;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.prop-image-preview img {
  width: 100%;
  display: block;
}

.prop-image-preview__empty {
  color: var(--color-text-placeholder);
  font-size: 12px;
}
</style>
