<template>
  <div class="canvas-empty">
    <div class="canvas-empty__icon">🧱</div>
    <div class="canvas-empty__title">Canvas пустой</div>
    <div class="canvas-empty__text">Перетащите блок из библиотеки или кликните на него</div>
  </div>
</template>

<style scoped>
.canvas-empty {
  padding: 48px 24px;
  text-align: center;
  color: var(--color-text-secondary);
}

.canvas-empty__icon {
  font-size: 36px;
  margin-bottom: var(--spacing-md);
}

.canvas-empty__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
}
</style>
