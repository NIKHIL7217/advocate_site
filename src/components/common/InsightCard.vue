<template>
  <article class="insight-card">
    <div class="insight-meta">
      <span>{{ item.category }}</span>
      <span>{{ item.readTime }}</span>
    </div>

    <h3>{{ item.title }}</h3>
    <p>{{ item.summary }}</p>

    <a href="#contact" class="insight-link">
      {{ item.cta }}
      <span>→</span>
    </a>
  </article>
</template>

<script setup>
defineProps({
  item: Object
})
</script>

<style scoped>
.insight-card {
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
  height: 100%;
}

.insight-card:hover {
  transform: translateY(-6px);
  border-color: rgba(216,154,92,0.3);
}

.insight-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
}

.insight-meta span:first-child {
  color: var(--gold);
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(216,154,92,0.25);
}

.insight-meta span:last-child {
  color: var(--muted);
  font-size: 13px;
}

.insight-card h3 {
  font-size: 22px;
  line-height: 1.35;
  margin-bottom: 12px;
}

.insight-card p {
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 20px;
}

.insight-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--gold);
  font-size: 14px;
  font-weight: 600;
}

.insight-link span {
  transition: transform 0.3s ease;
}

.insight-link:hover span {
  transform: translateX(4px);
}
</style>
