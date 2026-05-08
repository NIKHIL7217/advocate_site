<!-- <template>
  <div class="practice-card">
    <div class="card-head">
      <div class="icon">{{ item.icon }}</div>
      <h3>{{ item.title }}</h3>
    </div>

    <p>{{ item.text }}</p>
  </div>
</template>

<script setup>
defineProps({
  item: Object
})
</script>

<style scoped>
.practice-card {
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 24px;
  transition: var(--transition);
}

.practice-card:hover {
  transform: translateY(-6px);
  border-color: rgba(216,154,92,0.5);
}

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.icon {
  font-size: 24px;
  line-height: 1;
  flex-shrink: 0;
}

.practice-card h3 {
  font-size: 22px;
  margin: 0;
  line-height: 1.2;
}

.practice-card p {
  color: var(--muted);
  line-height: 1.6;
}
</style> -->
<template>
  <div class="practice-card">
    <div class="card-top">
      <div class="card-head">
        <div class="icon">{{ item.icon }}</div>
        <h3>{{ item.title }}</h3>
      </div>

      <span class="card-badge">{{ item.badge }}</span>
    </div>

    <p class="card-text">{{ item.text }}</p>

    <ul class="matter-list">
      <li v-for="(matter, index) in item.matters" :key="index">
        {{ matter }}
      </li>
    </ul>

    <a href="#contact" class="card-link">
      {{ item.cta }}
      <span>→</span>
    </a>
  </div>
</template>

<script setup>
defineProps({
  item: Object
})
</script>

<style scoped>
.practice-card {
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
  height: 100%;
}

.practice-card:hover {
  transform: translateY(-6px);
  border-color: rgba(216,154,92,0.35);
}

.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(216,154,92,0.12);
  font-size: 18px;
  flex-shrink: 0;
}

.card-head h3 {
  font-size: 20px;
  line-height: 1.2;
}

.card-badge {
  font-size: 12px;
  color: var(--gold);
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(216,154,92,0.25);
  white-space: nowrap;
}

.card-text {
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 18px;
}

.matter-list {
  list-style: none;
  margin-bottom: 22px;
}

.matter-list li {
  color: var(--heading);
  font-size: 14px;
  margin-bottom: 10px;
  padding-left: 18px;
  position: relative;
}

.matter-list li::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold);
  position: absolute;
  left: 0;
  top: 8px;
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--gold);
  font-size: 14px;
  font-weight: 600;
}

.card-link span {
  transition: transform 0.3s ease;
}

.card-link:hover span {
  transform: translateX(4px);
}
</style>
