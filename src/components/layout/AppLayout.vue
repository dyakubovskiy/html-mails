<script setup lang="ts"></script>

<template>
  <div class="app-layout">
    <aside class="sidebar sidebar--left">
      <slot name="left" />
    </aside>

    <main class="canvas-area">
      <slot name="center" />
    </main>

    <aside class="sidebar sidebar--right">
      <slot name="right" />
    </aside>
  </div>
</template>

<style scoped>
.app-layout {
  display: grid;
  grid-template-columns: var(--sidebar-left-width) minmax(500px, 1fr) var(
      --sidebar-right-width
    );
  min-height: calc(100vh - var(--header-height));
}

.sidebar {
  min-height: 0;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
}

.sidebar--right {
  border-right: none;
  border-left: 1px solid var(--color-border);
}

.canvas-area {
  min-width: 0;
}
</style>
