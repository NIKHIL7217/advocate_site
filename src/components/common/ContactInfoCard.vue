<template>
  <div class="info-card">
    <h3>{{ title }}</h3>

    <ul>
      <li v-for="(item, index) in info" :key="index">
        <span class="icon">{{ item.icon }}</span>
        <span>{{ item.text }}</span>
      </li>
    </ul>

    <button class="map-btn">{{ buttonText }}</button>

    <img :src="mapImage" alt="Map" class="map" />
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Office Information'
  },
  info: {
    type: Array,
    default: () => []
  },
  buttonText: {
    type: String,
    default: 'Get Directions'
  },
  mapImage: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.info-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 28px;
}

.info-card h3 {
  font-size: 24px;
  margin-bottom: 22px;
}

.info-card ul {
  list-style: none;
  margin-bottom: 20px;
}

.info-card li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: var(--muted);
  margin-bottom: 16px;
  line-height: 1.6;
}

.icon {
  color: var(--gold);
  font-size: 16px;
  min-width: 18px;
  margin-top: 2px;
}

.map-btn {
  background: var(--gold);
  color: #111;
  border: none;
  padding: 12px 18px;
  border-radius: 10px;
  cursor: pointer;
  margin-bottom: 20px;
  transition: var(--transition);
}

.map-btn:hover {
  background: var(--gold-dark);
}

.map {
  width: 100%;
  border-radius: 14px;
  display: block;
}
</style>
