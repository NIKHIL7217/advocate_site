<template>
  <div class="section-head">
    <span>{{ tag }}</span>
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  tag: String,
  title: String,
  text: String
})
</script>

<style scoped>
.section-head {
  text-align: center;
  margin-bottom: 50px;
}

.section-head span {
  color: var(--gold);
  font-size: 14px;
  font-weight: 700;
  display: block;
  margin-bottom: 20px;
}

.section-head h2 {
  font-size: 46px;
  line-height: 1.2;
  margin-bottom: 12px;
}

.section-head p {
  max-width: 700px;
  margin: 0 auto;
  color: var(--muted);
  line-height: 1.7;
}
</style>
