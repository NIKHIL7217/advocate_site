<template>
  <div class="faq-item" :class="{ open: isOpen }">
    <button class="faq-question" type="button" @click="isOpen = !isOpen">
      <span>{{ item.question }}</span>
      <span class="faq-icon">{{ isOpen ? '−' : '+' }}</span>
    </button>

    <div class="faq-answer" v-if="isOpen">
      <p>{{ item.answer }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  item: Object
})

const isOpen = ref(false)
</script>

<style scoped>
.faq-item {
  border: 1px solid var(--border);
  border-radius: 18px;
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
  overflow: hidden;
}

.faq-item.open {
  border-color: rgba(216,154,92,0.3);
}

.faq-question {
  width: 100%;
  border: none;
  background: transparent;
  padding: 20px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  text-align: left;
  cursor: pointer;
  color: var(--heading);
  font-size: 16px;
  font-weight: 600;
}

.faq-icon {
  color: var(--gold);
  font-size: 22px;
  line-height: 1;
  flex-shrink: 0;
}

.faq-answer {
  padding: 0 22px 20px;
}

.faq-answer p {
  color: var(--muted);
  line-height: 1.8;
}
</style>
