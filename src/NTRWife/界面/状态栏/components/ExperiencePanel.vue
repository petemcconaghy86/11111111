<template>
  <div class="exp">
    <div class="section-head">💕 老婆的经历</div>
    <div class="special-row">
      <div class="sp-card contraception">
        <div class="sp-icon">💊</div>
        <div class="sp-content">
          <div class="sp-title">避孕状态</div>
          <div class="sp-desc">{{ contraception }}</div>
        </div>
      </div>
    </div>

    <div class="part-list">
      <div v-for="p in parts" :key="p.key" class="part-card">
        <div class="part-head">
          <span class="part-icon">{{ p.icon }}</span>
          <span class="part-name">{{ p.name }}</span>
          <span class="part-count">{{ part_data(p.key).人数 }}人 / {{ part_data(p.key).次数 }}次</span>
        </div>
        <div class="part-body" v-if="part_data(p.key).人数 > 0 || has_cum(p.key)">
          <div class="part-desc">{{ part_data(p.key).描述 }}</div>
          <div class="part-cum" v-if="p.cum_label">
            {{ p.cum_label }}: 本次 {{ part_cum(p.key, p.cum_本次) }}ml / 累计 {{ part_cum(p.key, p.cum_累计) }}ml
          </div>
        </div>
        <div class="part-body vacant" v-else>
          <div class="part-desc">{{ part_data(p.key).描述 }}</div>
        </div>
      </div>
    </div>

    <div class="counter-grid">
      <div class="counter-card">
        <div class="c-title">💦 潮吹次数</div>
        <div class="c-val">本次 {{ squirt.本次 }} / 累计 {{ squirt.累计 }}</div>
        <div class="c-sub">单次最高: {{ squirt.单次最高 }}</div>
      </div>
      <div class="counter-card">
        <div class="c-title">❤️ 高潮次数</div>
        <div class="c-val">本次 {{ orgasm.本次 }} / 累计 {{ orgasm.累计 }}</div>
        <div class="c-sub">单次最高: {{ orgasm.单次最高 }}</div>
      </div>
      <div class="counter-card full">
        <div class="c-title">💧 全身精液</div>
        <div class="c-val">本次被射 {{ semen.本次被射 }}ml / 历史累计 {{ semen.历史累计 }}ml</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const parts = [
  { key: '口舌', name: '👄 口舌', icon: '👄', cum_label: '饮精', cum_本次: '饮精_本次', cum_累计: '饮精_累计' },
  { key: '胸部', name: '💗 胸部', icon: '💗', cum_label: '射胸', cum_本次: '射胸_本次', cum_累计: '射胸_累计' },
  { key: '丝脚', name: '🦶 丝脚', icon: '🦶', cum_label: '射丝脚', cum_本次: '射丝脚_本次', cum_累计: '射丝脚_累计' },
  { key: '逼穴', name: '🌸 逼穴', icon: '🌸', cum_label: '内射', cum_本次: '内射_本次', cum_累计: '内射_累计' },
  { key: '子宫', name: '💕 子宫', icon: '💕', cum_label: '灌精', cum_本次: '灌精_本次', cum_累计: '灌精_累计' },
] as const;

function part_data(key: string) {
  return store.data.安碧如经历[key];
}
function part_cum(key: string, field: string) {
  return store.data.安碧如经历[key][field];
}
function has_cum(key: string) {
  const p = store.data.安碧如经历[key];
  return (p.饮精_累计 || p.射胸_累计 || p.射丝脚_累计 || p.内射_累计 || p.灌精_累计 || 0) > 0;
}

const contraception = computed(() => store.data.安碧如经历.避孕状态);
const squirt = computed(() => store.data.安碧如经历.潮吹次数);
const orgasm = computed(() => store.data.安碧如经历.高潮次数);
const semen = computed(() => store.data.安碧如经历.全身精液);
</script>

<style lang="scss" scoped>
.exp { display: flex; flex-direction: column; gap: 6px; }

.section-head {
  font-size: 12px;
  font-weight: 600;
  color: var(--c-blush);
  border-bottom: 1px solid var(--c-line);
  padding-bottom: 2px;
}

.special-row { display: flex; gap: 6px; margin-bottom: 4px; }

.sp-card {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--c-charcoal);
  padding: 6px 8px;
  border-left: 2px solid var(--c-gilt);
}

.sp-icon { font-size: 16px; }
.sp-title { font-size: 10.5px; color: var(--c-mist); }
.sp-desc { font-size: 11.5px; color: var(--c-bone); }

.part-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
}

.part-card {
  background: var(--c-charcoal);
  border: 1px solid var(--c-line);
  padding: 5px 7px;
}

.part-head {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 3px;
  font-size: 11.5px;
}

.part-icon { font-size: 13px; }
.part-name { font-weight: 600; color: var(--c-bone); }
.part-count {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--c-ember);
  font-family: var(--font-mono);
}

.part-body { font-size: 11px; line-height: 1.35; }
.part-desc { color: var(--c-mist); }
.part-cum { color: var(--c-blush); margin-top: 2px; font-family: var(--font-mono); }
.part-body.vacant .part-desc { color: var(--c-mist); font-style: italic; opacity: 0.85; }

.counter-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
  margin-top: 4px;
}

.counter-card {
  background: var(--c-charcoal);
  border-left: 2px solid var(--c-ember);
  padding: 5px 8px;
  font-size: 11px;
}

.counter-card.full { grid-column: 1 / -1; }

.c-title { color: var(--c-mist); font-size: 10.5px; margin-bottom: 1px; }
.c-val { color: var(--c-bone); font-family: var(--font-mono); }
.c-sub { color: var(--c-mist); font-size: 10.5px; }

@media (max-width: 520px) {
  .part-list { grid-template-columns: 1fr; }
}
</style>