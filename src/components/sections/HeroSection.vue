<!-- <script setup>
import PrimaryButton from '../common/PrimaryButton.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero-grid">
      <div class="hero-content">
          <span class="tag">{{ t.hero.overline }}</span>
          <h1>{{ t.hero.title }}</h1>
          <p>{{ t.hero.subtitle }}</p>

          <PrimaryButton href="#contact">
            Book a Consultation
          </PrimaryButton>

          <PrimaryButton href="#practice" variant="outline">
            View Practice Areas
          </PrimaryButton>
      </div>
      <div class="hero-image">
        <img src="../../assets/images/image.png" alt="Lawyer" />
        <div class="badge">
          {{ t.brand.location }} <br />
          <span>{{ t.brand.title }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: 20px;
  background: var(--bg-soft);
  transition: background 0.35s ease;
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 50px;
  align-items: center;
}
.tag {
  color: var(--gold);
  font-size: 14px;
  font-weight: bold;
}
h1 {
  font-size: 68px;
  line-height: 1.05;
  margin: 16px 0;
  max-width: 700px;
}
p {
  color: var(--muted);
  font-size: 18px;
  line-height: 1.7;
  max-width: 620px;
}
.hero-buttons {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 34px;
}
button {
  padding: 14px 24px;
  border-radius: 10px;
  cursor: pointer;
}
.primary {
  background: var(--gold);
  color: #111;
  border: none;
}
.secondary {
  background: transparent;
  border: 1px solid var(--gold);
  color: white;
}
.hero-image {
  position: relative;
}
.hero-image img {
  width: 100%;
  border-radius: 20px;
}
.badge {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: rgba(10,15,28,0.9);
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
}
</style> -->
<template>
  <section id="home" class="hero">
    <div class="hero-overlay"></div>

    <div class="container hero-grid">
      <!-- LEFT -->
      <div class="hero-content">
        <span class="hero-tag">{{ t.hero.overline }}</span>

        <h1>{{ t.hero.title }}</h1>

        <p>{{ t.hero.subtitle }}</p>

        <div class="hero-actions">
          <PrimaryButton href="#contact">
            {{ t.hero.cta }}
          </PrimaryButton>

          <PrimaryButton href="#practice" variant="outline">
            {{ t.hero.secondaryCta }}
          </PrimaryButton>
        </div>

        <!-- <div class="availability-badge">
          <span class="dot"></span>
          {{ t.hero.availability }}
        </div> -->
      </div>

      <!-- RIGHT -->
      <div class="hero-visual">
        <div class="hero-image-wrap">
          <img src="../../assets/images/image.png" alt="Advocate Portrait" />
        </div>

        <!-- <div class="hero-badge location-badge">
          <strong>{{ t.brand.location }}</strong>
          <span>{{ t.brand.title }}</span>
        </div>

        <div class="hero-badge response-badge">
          <strong>{{ t.hero.responseTime }}</strong>
          <span>{{ t.hero.responseLabel }}</span>
        </div> -->
      </div>
    </div>

    <!-- TRUST STRIP
    <div class="hero-trust">
      <div class="container trust-grid">
        <div
          v-for="(stat, index) in t.hero.trustStats"
          :key="index"
          class="trust-item"
        >
          <strong>{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </div>
      </div>
    </div> -->
  </section>
</template>

<script setup>
import PrimaryButton from '../common/PrimaryButton.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
/* .hero {
  position: relative;
  padding: 90px 0 0;
  background:
    linear-gradient(90deg, rgba(7,16,34,0.96) 0%, rgba(7,16,34,0.88) 48%, rgba(7,16,34,0.42) 100%),
    url('../../assets/images/image3.png') center/cover no-repeat;
  overflow: hidden;
} */
.hero {
  position: relative;
  /* padding: clamp(72px, 9vw, 110px) 0 clamp(48px, 7vw, 84px); */
  /* padding-top: 45px; */

  overflow: hidden;

  background:
    linear-gradient(
      90deg,
      rgba(7,16,34,0.96) 0%,
      rgba(7,16,34,0.88) 48%,
      rgba(7,16,34,0.42) 100%
    ),
    url('../../assets/images/image3.png');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  transition:
    background 0.4s ease;
}
/* LIGHT MODE */

.light-theme .hero {

  background:
    linear-gradient(
      90deg,
      rgba(248,245,240,0.78) 0%,
      rgba(248,245,240,0.68) 45%,
      rgba(248,245,240,0.22) 100%
    ),
    url('../../assets/images/image4.png');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}


.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(216,154,92,0.12), transparent 35%),
    radial-gradient(circle at 80% 30%, rgba(216,154,92,0.08), transparent 30%);
  pointer-events: none;
}

.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
  gap: clamp(32px, 5vw, 60px);
  /* align-items: center; */
  align-items: end;
  min-height: min(720px, calc(100vh - 90px));
}

/* LEFT */
.hero-content {
  max-width: 680px;
}

.hero-tag {
  display: inline-block;
  color: var(--gold);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.4px;
  margin-bottom: 18px;
}

.hero-content h1 {
  font-size: clamp(44px, 5.8vw, 65px);
  line-height: 1.45;
  margin-bottom: 22px;
  max-width: 760px;
}

.hero-content p {
  max-width: 640px;
  color: var(--muted);
  font-size: clamp(16px, 1.55vw, 19px);
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.hero-actions .primary-btn + .primary-btn {
  margin-left: 0;
}

.availability-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
  padding: 12px 16px;
  border: 1px solid rgba(216,154,92,0.22);
  border-radius: 999px;
  color: var(--heading);
  background: rgba(255,255,255,0.03);
  font-size: 14px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 12px rgba(52,211,153,0.6);
}

/* RIGHT */
.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
}

/* .hero-image-wrap {
  width: 100%;
  max-width: 520px;
  border-radius: 28px;
  overflow: hidden;
  position: relative;
}

.hero-image-wrap img {
  width: 100%;
  display: block;
} */

.hero-image-wrap {
  width: 100%;
  max-width: 520px;
  /* aspect-ratio: 4 / 5; */
  border-radius: 28px;
  overflow: hidden;
  position: relative;
  margin: 0 auto;
}

.hero-image-wrap img{
  width: 110%;
  height: 100%;
  display: block;
  /* object-fit: cover; */
  object-fit: contain;
  /* object-position: center top; */
  object-position: bottom center;
}

.hero-badge {
  position: absolute;
  background: rgba(8,16,30,0.92);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 16px;
  padding: 14px 16px;
  min-width: 200px;
  backdrop-filter: blur(12px);
}

.hero-badge strong {
  display: block;
  color: white;
  font-size: 15px;
  margin-bottom: 4px;
}

.hero-badge span {
  color: var(--muted);
  font-size: 13px;
}

.location-badge {
  left: 10px;
  bottom: 40px;
}

.response-badge {
  right: -10px;
  top: 60px;
}

/* TRUST STRIP */
.hero-trust {
  position: relative;
  z-index: 2;
  margin-top: 40px;
  border-top: 1px solid rgba(216,154,92,0.2);
  border-bottom: 1px solid rgba(216,154,92,0.2);
  background: rgba(7,16,34,0.92);
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.trust-item {
  padding: 20px;
  text-align: center;
  border-right: 1px solid rgba(216,154,92,0.12);
}

.trust-item:last-child {
  border-right: none;
}

.trust-item strong {
  display: block;
  color: var(--gold);
  font-size: 28px;
  margin-bottom: 6px;
}

.trust-item span {
  color: var(--muted);
  font-size: 14px;
}

/* RESPONSIVE */
@media (max-width: 992px) {
  .hero {
    background-position: 62% center;
  }

  .light-theme .hero {
    background-position: 62% center;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    min-height: auto;
    text-align: center;
  }

  .hero-content {
    max-width: 100%;
  }

  .hero-content h1,
  .hero-content p {
    max-width: 100%;
  }

  .hero-content h1 {
    line-height: 1.15 !important;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-visual {
    margin-top: 8px;
  }

  .hero-image-wrap {
    max-width: 420px;
  }

  .location-badge,
  .response-badge {
    position: static;
    margin-top: 14px;
  }

  .hero-visual {
    flex-direction: column;
    align-items: center;
  }

  .trust-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    /* padding: 64px 0 56px !important; */
    padding: 64px 0 0 !important;
    background-position: 68% center;
  }

  .hero-content h1 {
    font-size: clamp(34px, 10vw, 46px) !important;
    line-height: 1.46 !important;
  }

  .hero-content p {
    font-size: 16px !important;
    line-height: 1.7;
  }

  .hero-actions {
    flex-direction: column;
    width: 100%;
    align-items: stretch;
  }

  .hero-actions .primary-btn {
    width: 100%;
  }

  .hero-actions .primary-btn + .primary-btn {
    margin-top: 12px;
  }

  .hero-image-wrap {
    max-width: min(100%, 360px);
    border-radius: 22px;
  }

  .trust-grid {
    grid-template-columns: 1fr;
  }

  .trust-item {
    border-right: none;
    border-bottom: 1px solid rgba(216,154,92,0.12);
  }

  .trust-item:last-child {
    border-bottom: none;
  }
}

@media (max-width: 480px) {
  .hero {
    /* padding: 56px 0 48px !important; */
    padding: 56px 0 0 !important;
  }

  .hero-tag {
    font-size: 13px;
    margin-bottom: 14px;
  }

  .hero-content h1 {
    font-size: clamp(30px, 9vw, 36px) !important;
  }

  .hero-actions {
    margin-top: 28px;
  }

  .hero-image-wrap {
    max-width: 300px;
    border-radius: 18px;
  }
}
</style>
