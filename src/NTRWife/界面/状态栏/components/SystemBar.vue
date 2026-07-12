<template>
  <div class="sys-bar">
    <div class="sys-row">
      <span class="sys-label">⏰</span>
      <span class="sys-val">{{ store.data.系统变量.当前时间 }}</span>
      <span class="sys-tag">{{ store.data.系统变量.时间段 }}</span>
    </div>
    <div class="sys-scene">
      🎭 {{ store.data.系统变量.当前情景 }}
    </div>
    <div class="sys-recent">
      📝 {{ store.data.系统变量.主线最近经历 }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.sys-bar {
  background: var(--c-charcoal);
  border-bottom: 1px solid var(--c-line);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
}

.sys-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--c-bone);
}

.sys-label { color: var(--c-gilt); }

.sys-tag {
  margin-left: auto;
  background: var(--c-line);
  color: var(--c-blush);
  padding: 1px 8px;
  border-radius: 10px;
  font-size: 11px;
}

.sys-scene {
  color: var(--c-bone);
  font-size: 12px;
  line-height: 1.3;
}

.sys-recent {
  color: var(--c-mist);
  font-size: 11px;
  font-style: italic;
  line-height: 1.3;
  border-top: 1px dashed var(--c-line);
  padding-top: 4px;
  margin-top: 2px;
}
</style>