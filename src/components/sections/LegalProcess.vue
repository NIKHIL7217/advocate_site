<template>
  <section class="legal-process">
    <div class="container">
      <SectionTitle
        :tag="t.legalProcess.overline"
        :title="t.legalProcess.title"
        :text="t.legalProcess.intro"
      />

      <div class="process-grid">
        <ProcessCard
          v-for="(item, index) in t.legalProcess.steps"
          :key="index"
          :item="item"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from '../common/SectionTitle.vue'
import ProcessCard from '../common/ProcessCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
.legal-process {
  padding: 100px 0;
  background: var(--section);
  transition: background 0.35s ease;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
  margin-top: 40px;
}

@media (max-width: 768px) {
  .legal-process {
    padding: 80px 0;
  }

  .process-grid {
    grid-template-columns: 1fr;
  }
}
</style>
