<template>
  <section class="faq-section">
    <div class="container">
      <SectionTitle
        :tag="t.faq.overline"
        :title="t.faq.title"
        :text="t.faq.intro"
      />

      <div class="faq-list">
        <FaqItem
          v-for="(item, index) in t.faq.items"
          :key="index"
          :item="item"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from '../common/SectionTitle.vue'
import FaqItem from '../common/FaqItem.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
.faq-section {
  padding: 100px 0;
  background: var(--section);
  transition: background 0.35s ease;
}

.faq-list {
  display: grid;
  gap: 16px;
  margin-top: 40px;
}

@media (max-width: 768px) {
  .faq-section {
    padding: 80px 0;
  }
}
</style>
