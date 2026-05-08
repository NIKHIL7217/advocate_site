<template>
  <section class="trust-strip-section">
    <div class="container trust-strip-grid">
      <div class="trust-card" v-for="(item, index) in trustItems" :key="index">
        <div class="trust-icon">{{ item.icon }}</div>
        <div class="trust-content">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const trustItems = computed(() => [
  {
    icon: '🔒',
    title: t.value.trustStrip[0].title,
    text: t.value.trustStrip[0].text
  },
  {
    icon: '⚖',
    title: t.value.trustStrip[1].title,
    text: t.value.trustStrip[1].text
  },
  {
    icon: '⏱',
    title: t.value.trustStrip[2].title,
    text: t.value.trustStrip[2].text
  },
  {
    icon: '🛡',
    title: t.value.trustStrip[3].title,
    text: t.value.trustStrip[3].text
  }
])
</script>

<style scoped>
.trust-strip-section {
  padding: 38px 0;
  background: linear-gradient(180deg, rgba(8,18,34,0.96), rgba(6,14,28,1));
  border-bottom: 1px solid rgba(216,154,92,0.08);
}

.trust-strip-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.trust-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 18px;
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
}

.trust-card:hover {
  transform: translateY(-4px);
  border-color: rgba(216,154,92,0.3);
}

.trust-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(216,154,92,0.12);
  display: grid;
  place-items: center;
  font-size: 18px;
  flex-shrink: 0;
}

.trust-content h3 {
  font-size: 16px;
  margin-bottom: 6px;
  line-height: 1.3;
}

.trust-content p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}

/* RESPONSIVE */
@media (max-width: 992px) {
  .trust-strip-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .trust-strip-grid {
    grid-template-columns: 1fr;
  }
}
</style>
