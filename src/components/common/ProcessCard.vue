<template>
  <div class="process-card">
    <div class="step">{{ item.step }}</div>

    <div class="process-body">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: Object
})
</script>

<style scoped>
.process-card {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
}

.process-card:hover {
  transform: translateY(-4px);
  border-color: rgba(216,154,92,0.3);
}

.step {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: rgba(216,154,92,0.12);
  color: var(--gold);
  font-weight: 700;
  flex-shrink: 0;
}

.process-body h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.process-body p {
  color: var(--muted);
  line-height: 1.7;
}
</style>
