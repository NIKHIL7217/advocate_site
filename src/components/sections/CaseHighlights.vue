<template>
  <section class="case-highlights" id="case-highlights">
    <div class="container">
      <SectionTitle
        :tag="t.caseHighlights.overline"
        :title="t.caseHighlights.title"
        :text="t.caseHighlights.intro"
      />

      <div class="case-track">
        <CaseCard
          v-for="(item, index) in t.caseHighlights.items"
          :key="index"
          :item="{
            ...item,
            outcomeLabel: t.caseHighlights.outcomeLabel
          }"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from '../common/SectionTitle.vue'
import CaseCard from '../common/CaseCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
.case-highlights {
  padding: 40px 0;
  background: var(--bg);
  transition: background 0.35s ease;
}

.case-track {
  display: flex;
  gap: 22px;
  overflow-x: auto;
  padding-top: 40px;
  padding-bottom: 8px;
  scroll-snap-type: x mandatory;
}

.case-track::-webkit-scrollbar {
  height: 8px;
}

.case-track::-webkit-scrollbar-thumb {
  background: rgba(216,154,92,0.35);
  border-radius: 999px;
}

.case-track :deep(.case-card) {
  scroll-snap-align: start;
}

@media (max-width: 768px) {
  .case-highlights {
    padding: 80px 0;
  }
}
</style>
