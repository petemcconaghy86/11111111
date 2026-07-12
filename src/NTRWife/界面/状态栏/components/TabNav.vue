<template>
  <nav class="tabs">
    <button
      v-for="tab in props.tabs"
      :key="tab.id"
      class="tab-button"
      :class="{ active: model === tab.id }"
      :aria-expanded="model === tab.id"
      type="button"
      @click="toggleTab(tab.id)"
    >
      {{ tab.label }}
    </button>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{
  tabs: { id: string; label: string }[];
}>();

const model = defineModel<string>({ required: true });

function toggleTab(id: string) {
  model.value = model.value === id ? model.value : id;
}
</script>

<style lang="scss" scoped>
.tabs {
  display: flex;
  background-color: var(--c-charcoal);
  border-bottom: 1px solid var(--c-line);
}

.tab-button {
  flex: 1;
  padding: 7px;
  border: none;
  background: transparent;
  color: var(--c-mist);
  font-size: 0.85rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s;
  border-right: 1px solid var(--c-line);
}

.tab-button:last-child { border-right: none; }

.tab-button:hover {
  background-color: var(--c-line);
  color: var(--c-bone);
}

.tab-button.active {
  background-color: var(--c-ink);
  color: var(--c-ember);
  box-shadow: inset 0 -2px 0 var(--c-ember);
}
</style>