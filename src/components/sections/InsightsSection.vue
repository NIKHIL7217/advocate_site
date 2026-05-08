<template>
  <section class="insights">
    <div class="container">
      <SectionTitle
        :tag="t.insights.overline"
        :title="t.insights.title"
        :text="t.insights.intro"
      />

      <div class="insights-grid">
        <InsightCard
          v-for="(item, index) in insightItems"
          :key="index"
          :item="item"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import SectionTitle from '../common/SectionTitle.vue'
import InsightCard from '../common/InsightCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const insightItems = computed(() =>
  t.value.insights.items.map((item) => ({
    ...item,
    cta: t.value.insights.cta
  }))
)
</script>

<style scoped>
.insights {
  padding: 100px 0;
  background: var(--bg);
  transition: background 0.35s ease;
}

.insights-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-top: 40px;
}

@media (max-width: 992px) {
  .insights-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .insights {
    padding: 80px 0;
  }

  .insights-grid {
    grid-template-columns: 1fr;
  }
}
</style>
