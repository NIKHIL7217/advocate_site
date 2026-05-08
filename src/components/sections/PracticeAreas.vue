<!-- <template>
  <section id="practice" class="practice">
    <div class="container">
      <SectionTitle :title="t.practiceAreas.title" />

      <div class="practice-grid">
        <PracticeCard
          v-for="(item, index) in t.practiceAreas.areas"
          :key="index"
          :item="{
            icon: item.icon,
            title: item.title,
            text: item.description
          }"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from '../common/SectionTitle.vue'
import PracticeCard from '../common/PracticeCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
.practice {
  padding: 50px 0;
  background: var(--section);
  transition: background 0.35s ease;
}

.practice-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
</style> -->
<template>
  <section id="practice" class="practice">
    <div class="container">
      <SectionTitle
        :tag="t.practiceAreas.over_line"
        :title="t.practiceAreas.title"
        :text="t.practiceAreas.intro"
      />

      <div class="practice-grid">
        <PracticeCard
          v-for="(item, index) in practiceItems"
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
import PracticeCard from '../common/PracticeCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const practiceItems = computed(() =>
  t.value.practiceAreas.areas.map((item) => ({
    icon: item.icon,
    title: item.title,
    text: item.description,
    badge: item.badge,
    matters: item.matters,
    cta: t.value.practiceAreas.cta
  }))
)
</script>

<style scoped>
.practice {
  padding: 40px 0;
  background: var(--section);
  transition: background 0.35s ease;
}

.practice-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-top: 40px;
}

@media (max-width: 992px) {
  .practice-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .practice {
    padding: 80px 0;
  }

  .practice-grid {
    grid-template-columns: 1fr;
  }
}
</style>
