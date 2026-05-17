<script setup lang="ts">
defineProps<{
  modelValue: string
  label: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label class="prop-field">
    <span class="prop-field__label">{{ label }}</span>
    <div class="prop-color">
      <input
        class="prop-color__picker"
        type="color"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <input
        class="prop-color__hex"
        type="text"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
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

.prop-color {
  display: flex;
  gap: 8px;
}

.prop-color__picker {
  width: 40px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: white;
}

.prop-color__hex {
  flex: 1;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
</style>
