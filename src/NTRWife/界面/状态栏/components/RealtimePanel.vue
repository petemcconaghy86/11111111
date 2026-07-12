<template>
  <div class="rt">
    <div class="section-head">🧦 丝袜状态</div>
    <div class="stocking-grid">
      <div class="kv"><span class="k">款色</span><span class="v">{{ stocking.款色 }}</span></div>
      <div class="kv"><span class="k">完整性</span><span class="v">{{ stocking.完整性 }}</span></div>
      <div class="kv full"><span class="k">穿法/所在</span><span class="v">{{ stocking.穿法或所在 }}</span></div>
    </div>

    <div class="section-head">👗 穿着状态</div>
    <div class="attire-grid">
      <div v-for="(val, key) in attire" :key="key" class="attire-item">
        <span class="attire-key">{{ key }}</span>
        <span class="attire-val">{{ val }}</span>
      </div>
    </div>

    <div class="section-head">📍 当前位置 / 活动</div>
    <div class="loc">{{ store.data.安碧如.当前位置 }}</div>
    <div class="act">🎯 {{ store.data.安碧如.当前活动 }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const stocking = computed(() => store.data.安碧如.丝袜状态);
const attire = computed(() => store.data.安碧如.穿着状态);
</script>

<style lang="scss" scoped>
.rt { display: flex; flex-direction: column; gap: 6px; }

.section-head {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--c-gilt);
  border-bottom: 1px solid var(--c-line);
  padding-bottom: 2px;
  margin-top: 6px;
}

.stocking-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
}

.kv {
  background: var(--c-charcoal);
  padding: 4px 7px;
  border-left: 2px solid var(--c-blush);
  font-size: 11.5px;
}

.kv.full { grid-column: 1 / -1; }

.k { color: var(--c-mist); margin-right: 5px; font-size: 10.5px; }
.v { color: var(--c-bone); }

.attire-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 4px;
}

.attire-item {
  background: var(--c-charcoal);
  padding: 4px 6px;
  border: 1px solid var(--c-line);
  font-size: 11px;
  line-height: 1.3;
}

.attire-key {
  display: block;
  color: var(--c-gilt);
  font-size: 10px;
  margin-bottom: 1px;
}

.attire-val { color: var(--c-bone); }

.loc {
  background: var(--c-charcoal);
  padding: 5px 8px;
  border-left: 2px solid var(--c-gilt);
  font-size: 11.5px;
  color: var(--c-bone);
}

.act {
  background: var(--c-charcoal);
  padding: 5px 8px;
  border-left: 2px solid var(--c-ember);
  font-size: 11.5px;
  color: var(--c-blush);
  font-style: italic;
}

@media (max-width: 520px) {
  .attire-grid { grid-template-columns: 1fr 1fr; }
  .stocking-grid { grid-template-columns: 1fr; }
}
</style>