<template>
  <section id="testimonials" class="testimonials">
    <div class="container">
      <SectionTitle
        :tag="t.testimonials.heading"
        :title="t.testimonials.subheading"
      />

      <div class="testimonial-grid">
        <TestimonialCard
          v-for="(review, index) in testimonialItems"
          :key="index"
          :item="review"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import SectionTitle from '../common/SectionTitle.vue'
import TestimonialCard from '../common/TestimonialCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const testimonialItems = computed(() =>
  t.value.testimonials.reviews.map((quote, index) => ({
    quote,
    initials: t.value.testimonials.names[index]
      .split(' ')
      .map(word => word[0])
      .join(''),
    name: t.value.testimonials.names[index],
    role: t.value.testimonials.roles[index]
  }))
)
</script>

<style scoped>
.testimonials {
  padding: 50px 0;
  background: var(--bg-soft);
  transition: background 0.35s ease;
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
</style>
