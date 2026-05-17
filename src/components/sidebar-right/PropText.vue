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
    <textarea
      v-if="modelValue.length > 40"
      class="prop-field__control prop-field__control--textarea"
      :value="modelValue"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <input
      v-else
      class="prop-field__control"
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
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
  min-height: 36px;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.prop-field__control--textarea {
  min-height: 88px;
  resize: vertical;
}
</style>
