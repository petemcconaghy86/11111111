<template>
  <div class="card">
    <SystemBar />
    <DecayBar />
    <TabNav v-model="active_tab" :tabs="tabs" />
    <div class="content-area">
      <div v-if="active_tab === 'realtime'" class="tab-pane active">
        <RealtimePanel />
      </div>
      <div v-else-if="active_tab === 'experience'" class="tab-pane active">
        <ExperiencePanel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SystemBar from './components/SystemBar.vue';
import DecayBar from './components/DecayBar.vue';
import TabNav from './components/TabNav.vue';
import RealtimePanel from './components/RealtimePanel.vue';
import ExperiencePanel from './components/ExperiencePanel.vue';

const tabs = [
  { id: 'realtime', label: '实时状态' },
  { id: 'experience', label: '老婆的经历' },
];

const active_tab = useLocalStorage<string>('ntr_status:active_tab', 'realtime');
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  max-width: 720px;
  background-color: var(--c-ink);
  border: 1px solid var(--c-line);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  font-family: var(--font-sans);
  color: var(--c-bone);
  font-size: 13px;
  line-height: 1.4;
  margin: 0 auto;
}

.content-area {
  padding: 10px;
  min-height: 0;
}

.tab-pane {
  display: none;
  animation: fade 0.35s ease;
}

.tab-pane.active {
  display: block;
}

@keyframes fade {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>