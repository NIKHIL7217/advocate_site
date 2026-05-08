<!-- <template>
  <section id="about" class="about">
    <div class="container about-grid">
      <div class="about-image">
        <img src="../../assets/images/image2.png" alt="Lawyer in Court" />
      </div>

      <div class="about-content">
        <span class="tag">{{ t.about.overline }}</span>
        <h2>{{ t.about.title }}</h2>
        <p>{{ t.about.para2 }}</p>

        <div class="stats">
          <StatCard
            v-for="(stat, index) in t.about.stats"
            :key="index"
            :value="stat.value"
            :label="stat.label"
          />
        </div>

        <ul>
          <li v-for="(point, index) in t.about.points" :key="index">
            {{ point }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import StatCard from '../common/StatCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
.about {
  padding: 40px 0;
  background: var(--bg);
  transition: background 0.35s ease;
}

.about-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 50px;
  align-items: center;
}

.about-image img {
  width: 100%;
  border-radius: 20px;
}

.tag {
  color: var(--gold);
  font-size: 14px;
  font-weight: bold;
}

.about-content h2 {
  font-size: 46px;
  line-height: 1.2;
  margin: 14px 0 18px;
}

.about-content p {
  color: var(--muted);
  line-height: 1.8;
}

.stats {
  display: flex;
  gap: 16px;
  margin: 28px 0;
  flex-wrap: wrap;
}

ul {
  list-style: none;
}

ul li {
  color: var(--text);
  margin-bottom: 12px;
  position: relative;
  padding-left: 22px;
}

ul li::before {
  content: "•";
  color: var(--gold);
  position: absolute;
  left: 0;
}
</style> -->
<template>
  <section id="about" class="about">
    <div class="container">
      <!-- TOP -->
      <div class="about-top">
        <div class="about-intro">
          <span class="tag">{{ t.about.overline }}</span>
          <h2>{{ t.about.title }}</h2>
          <p>{{ t.about.para1 }}</p>
        </div>

        <!-- <div class="about-note">
          <div class="note-card">
            <span class="note-icon">⚖</span>
            <div>
              <h3>{{ t.about.noteTitle }}</h3>
              <p>{{ t.about.noteText }}</p>
            </div>
          </div>
        </div> -->
      </div>

      <!-- MAIN -->
      <div class="about-main">
        <!-- IMAGE -->
        <div class="about-visual">
          <img src="../../assets/images/image2.png" alt="Advocate in Court" />

          <div class="experience-badge">
            <strong>{{ t.about.stats[0].value }}</strong>
            <span>{{ t.about.stats[0].label }}</span>
          </div>
        </div>

        <!-- CONTENT -->
        <div class="about-content">
          <p class="lead">{{ t.about.para2 }}</p>

          <div class="principles-grid">
            <div
              class="principle-card"
              v-for="(item, index) in principles"
              :key="index"
            >
              <span class="principle-icon">{{ item.icon }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- BOTTOM TRUST STRIP -->
      <div class="about-bottom">
        <div class="about-metrics">
          <div
            class="metric-item"
            v-for="(stat, index) in t.about.stats"
            :key="index"
          >
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>

        <div class="about-points">
          <span v-for="(point, index) in t.about.points" :key="index">
            {{ point }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const principles = computed(() => [
  {
    icon: '🔒',
    title: t.value.about.principles[0].title,
    text: t.value.about.principles[0].text
  },
  {
    icon: '🧠',
    title: t.value.about.principles[1].title,
    text: t.value.about.principles[1].text
  },
  {
    icon: '📄',
    title: t.value.about.principles[2].title,
    text: t.value.about.principles[2].text
  },
  {
    icon: '⚔',
    title: t.value.about.principles[3].title,
    text: t.value.about.principles[3].text
  }
])
</script>

<style scoped>
.about {
  padding: 40px 0;
  background: var(--bg);
  transition: background 0.35s ease;
}

/* TOP */
.about-top {
  /* display: grid;
  grid-template-columns: 1fr 0.7fr; */

  display: block;
  margin-bottom: 40px;
  gap: 30px;
  align-items: start;
  margin-bottom: 40px;
}

.tag {
  display: inline-block;
  color: var(--gold);
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 12px;
}

/* .about-intro h2 {
  font-size: 50px;
  line-height: 1.45;
  max-width: 680px;
  margin-bottom: 18px;
} */

.about-intro h2 {

  font-size: 58px;

  line-height: 1.18;

  max-width: 100%;

  margin-bottom: 18px;

  letter-spacing: -1px;
}

.about-intro p {
  color: var(--muted);
  line-height: 1.8;
  max-width: 700px;
}

.note-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 22px;
  border-radius: 20px;
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--border);
}

.note-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: rgba(216,154,92,0.12);
  font-size: 18px;
  flex-shrink: 0;
}

.note-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.note-card p {
  color: var(--muted);
  line-height: 1.7;
}

/* MAIN */
.about-main {
  display: grid;
  grid-template-columns: 0.5fr 1.05fr;
  gap: 40px;
  /* align-items: center; */
}

.about-visual {
  position: relative;
}

.about-visual img {
  width: 100%;
  border-radius: 24px;
  display: block;
}

.experience-badge {
  position: absolute;
  left: 20px;
  bottom: 20px;
  padding: 14px 18px;
  border-radius: 16px;
  background: rgba(8,16,30,0.92);
  border: 1px solid rgba(255,255,255,0.06);
  min-width: 160px;
}

.experience-badge strong {
  display: block;
  color: var(--gold);
  font-size: 26px;
  margin-bottom: 4px;
}

.experience-badge span {
  color: var(--muted);
  font-size: 13px;
}

.lead {
  color: var(--muted);
  line-height: 1.8;
  margin-bottom: 24px;
}

.principles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.principle-card {
  padding: 22px;
  border-radius: 18px;
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--border);
  transition: var(--transition);
}

.principle-card:hover {
  transform: translateY(-4px);
  border-color: rgba(216,154,92,0.28);
}

.principle-icon {
  display: inline-flex;
  margin-bottom: 12px;
  font-size: 18px;
}

.principle-card h3 {
  font-size: 17px;
  margin-bottom: 8px;
}

.principle-card p {
  color: var(--muted);
  line-height: 1.7;
  font-size: 14px;
}

/* BOTTOM */
.about-bottom {
  margin-top: 40px;
  padding: 24px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.02);
}

.about-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding-bottom: 22px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.metric-item {
  text-align: center;
}

.metric-item strong {
  display: block;
  color: var(--gold);
  font-size: 30px;
  margin-bottom: 6px;
}

.metric-item span {
  color: var(--muted);
  font-size: 14px;
}

/* .about-points {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
  padding-top: 18px;
} */
 .about-points {

  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 18px;

  padding-top: 18px;
}

/* .about-points span {
  color: var(--heading);
  position: relative;
  padding-left: 18px;
} */

.about-points span {

  color: var(--heading);

  position: relative;

  /* padding-left: 18px; */
  padding-left: 14px;

  text-align: center;

  /* display:flex;

  justify-content:center; */
  display:inline-block;
}

.about-points span::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold);
  position: absolute;
  left: 80px;
  /* top: 8px; */
  top: 50%;
  transform: translateY(-50%);
}

/* RESPONSIVE */
@media (max-width: 992px) {
  .about-top,
  .about-main {
    grid-template-columns: 1fr;
  }

  .about-intro,
  .about-content {
    text-align: center;
  }

  .about-intro h2,
  .about-intro p {
    max-width: 100%;
  }

  .principles-grid {
    grid-template-columns: 1fr;
  }

  .about-points {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .about {
    padding: 80px 0;
  }

  /* .about-intro h2 {
    font-size: 38px;
  } */
  .about-intro h2 {

  font-size: 34px;

  line-height: 1.25;
  }

  .about-metrics {
    grid-template-columns: 1fr;
  }

  /* .about-points {
    flex-direction: column;
    align-items: flex-start;
  } */
   .about-points {

  grid-template-columns: 1fr;

  gap: 12px;
}
}
</style>
