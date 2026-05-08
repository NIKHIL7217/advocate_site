<template>
  <div class="case-card">
    <div class="case-top">
      <span class="case-type">{{ item.type }}</span>
      <span class="case-year">{{ item.year }}</span>
    </div>

    <h3>{{ item.title }}</h3>
    <p class="case-summary">{{ item.summary }}</p>

    <div class="case-tags">
      <span v-for="(tag, index) in item.tags" :key="index">
        {{ tag }}
      </span>
    </div>

    <div class="case-outcome">
      <strong>{{ item.outcomeLabel }}</strong>
      <p>{{ item.outcome }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: Object
})
</script>

<style scoped>
.case-card {
  min-width: 340px;
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
}

.case-card:hover {
  transform: translateY(-6px);
  border-color: rgba(216,154,92,0.35);
}

.case-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.case-type {
  font-size: 12px;
  color: var(--gold);
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(216,154,92,0.25);
}

.case-year {
  color: var(--muted);
  font-size: 13px;
}

.case-card h3 {
  font-size: 22px;
  line-height: 1.3;
  margin-bottom: 12px;
}

.case-summary {
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 18px;
}

.case-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.case-tags span {
  font-size: 12px;
  color: var(--heading);
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255,255,255,0.04);
}

.case-outcome {
  padding-top: 16px;
  border-top: 1px solid rgba(255,255,255,0.06);
}

.case-outcome strong {
  display: block;
  color: var(--gold);
  font-size: 14px;
  margin-bottom: 6px;
}

.case-outcome p {
  color: var(--muted);
  line-height: 1.7;
  font-size: 14px;
}
</style>
