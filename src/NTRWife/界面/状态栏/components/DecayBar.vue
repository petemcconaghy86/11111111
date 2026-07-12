<template>
  <div class="decay-bar">
    <div class="decay-head">
      <span class="decay-name">⭐ 安碧如</span>
      <span class="decay-stage">{{ stage_label }}</span>
    </div>
    <div class="decay-track">
      <div class="decay-fill" :style="{ width: value + '%' }"></div>
      <div class="decay-ticks">
        <span v-for="t in thresholds" :key="t" class="tick" :style="{ left: t + '%' }"></span>
      </div>
    </div>
    <div class="decay-foot">
      <span class="decay-label">❤️‍🔥 堕落值</span>
      <span class="decay-value">{{ value }}<span class="unit">/100</span></span>
    </div>
    <div class="psyche">
      💭 {{ store.data.安碧如.心理状态 }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const value = computed(() => store.data.安碧如.堕落值 ?? 0);

const thresholds = [10, 30, 55, 80];

const stage_label = computed(() => {
  const v = value.value;
  if (v < 10) return '起点·纯妻';
  if (v < 30) return '试探期';
  if (v < 55) return '沉沦前段';
  if (v < 80) return '沉沦后段';
  return '背德上瘾';
});
</script>

<style lang="scss" scoped>
.decay-bar {
  padding: 10px;
  border-bottom: 1px solid var(--c-ember);
  background: linear-gradient(180deg, rgba(201,55,74,0.08), transparent);
}

.decay-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.decay-name {
  font-weight: 700;
  color: var(--c-bone);
  font-size: 13px;
}

.decay-stage {
  color: var(--c-ember);
  font-size: 11px;
  font-weight: 600;
  background: rgba(201,55,74,0.15);
  padding: 1px 8px;
  border-radius: 8px;
}

.decay-track {
  position: relative;
  height: 10px;
  background: var(--c-charcoal);
  border: 1px solid var(--c-line);
  overflow: hidden;
}

.decay-fill {
  position: absolute;
  left: 0; top: 0; bottom: 0;
  background: linear-gradient(90deg, var(--c-blush), var(--c-ember));
  transition: width 0.4s ease;
}

.decay-ticks {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.tick {
  position: absolute;
  top: 0; bottom: 0;
  width: 1px;
  background: var(--c-bone);
  opacity: 0.35;
  transform: translateX(-0.5px);
}

.decay-foot {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 11px;
}

.decay-label { color: var(--c-mist); }
.decay-value {
  color: var(--c-ember);
  font-weight: 700;
  font-family: var(--font-mono);
}
.unit { color: var(--c-mist); font-weight: 400; margin-left: 1px; }

.psyche {
  margin-top: 6px;
  padding-top: 5px;
  border-top: 1px dashed var(--c-line);
  color: var(--c-blush);
  font-size: 11px;
  font-style: italic;
  line-height: 1.35;
}
</style>