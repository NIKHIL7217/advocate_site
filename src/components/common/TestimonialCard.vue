<template>
  <div class="testimonial-card">
    <div class="stars">★★★★★</div>
    <p class="quote">“{{ item.quote }}”</p>

    <div class="user">
      <div class="avatar">{{ item.initials }}</div>
      <div>
        <h4>{{ item.name }}</h4>
        <span>{{ item.role }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: Object
})
</script>

<style scoped>
.testimonial-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 28px;
}

.stars {
  color: var(--gold);
  margin-bottom: 18px;
  font-size: 18px;
}

.quote {
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 24px;
  min-height: 100px;
}

.user {
  display: flex;
  align-items: center;
  gap: 14px;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--gold);
  color: #111;
  display: grid;
  place-items: center;
  font-weight: bold;
}

.user h4 {
  font-size: 16px;
}

.user span {
  color: var(--muted);
  font-size: 13px;
}
</style>
