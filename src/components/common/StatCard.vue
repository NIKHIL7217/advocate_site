<template>
  <div class="stat-card">
    <h3>{{ value }}</h3>
    <p>{{ label }}</p>
  </div>
</template>

<script setup>
defineProps({
  value: String,
  label: String
})
</script>

<style scoped>
.stat-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 24px;
  min-width: 160px;
}

.stat-card h3 {
  color: var(--gold);
  font-size: 34px;
  margin-bottom: 8px;
}

.stat-card p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.5;
}
</style>
