<!-- <template>
  <section id="contact" class="contact">
    <div class="container contact-grid">
      <div class="form-side">
        <span class="tag">{{ t.contact.heading }}</span>
        <h2>{{ t.contact.bookConsultation }}</h2>
        <p>{{ t.contact.intro }}</p>

        <form class="contact-form">
          <div class="row">
            <input type="text" :placeholder="t.contact.form.name" />
            <input type="text" :placeholder="t.contact.form.phone" />
          </div>

          <div class="row">
            <input type="email" :placeholder="t.contact.form.email" />
            <input type="text" :placeholder="t.contact.form.matter" />
          </div>

          <textarea rows="6" :placeholder="t.contact.form.message"></textarea>
          <button type="submit">{{ t.contact.form.submit }}</button>
        </form>
      </div>

      <ContactInfoCard
        :title="t.officeInfo.heading"
        :info="officeInfo"
        :buttonText="t.officeInfo.directions"
        :mapImage="mapImage"
      />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import ContactInfoCard from '../common/ContactInfoCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const mapImage = '/map.png'

const officeInfo = computed(() => [
  { icon: '📍', text: t.value.contact.address },
  { icon: '📞', text: t.value.contact.phone },
  { icon: '✉', text: t.value.contact.email },
  { icon: '🕒', text: t.value.contact.hours }
])
</script>

<style scoped>
.contact {
  padding: 50px 0;
  background: var(--contact-bg);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 30px;
}

.tag {
  color: var(--gold);
  font-size: 14px;
  font-weight: 700;
}

.form-side h2 {
  font-size: 42px;
  margin: 12px 0;
}

.form-side p {
  color: var(--muted);
  margin-bottom: 28px;
  line-height: 1.7;
}

.contact-form .row {
  display: flex;
  gap: 14px;
  margin-bottom: 14px;
}

input,
textarea {
  width: 100%;
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px;
  color: white;
  outline: none;
}

textarea {
  margin-bottom: 14px;
  resize: none;
}

button {
  background: var(--gold);
  color: #111;
  border: none;
  padding: 14px 22px;
  border-radius: 10px;
  cursor: pointer;
}
</style> -->
<template>
  <section id="contact" class="contact">
    <div class="container">
      <div class="contact-shell">
        <!-- LEFT -->
        <div class="contact-info">
          <span class="tag">{{ t.contact.heading }}</span>
          <h2>{{ t.contact.bookConsultation }}</h2>
          <p class="intro">{{ t.contact.intro }}</p>

          <div class="contact-points">
            <div class="point" v-for="(item, index) in contactPoints" :key="index">
              <span class="point-icon">{{ item.icon }}</span>
              <div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.text }}</p>
              </div>
            </div>
          </div>

          <div class="contact-note">
            <span>🔒</span>
            <p>{{ t.contact.note }}</p>
          </div>
        </div>

        <!-- RIGHT -->
        <div class="contact-form-wrap">
          <form class="contact-form">
            <div class="row">
              <input type="text" :placeholder="t.contact.form.name" />
              <input type="text" :placeholder="t.contact.form.phone" />
            </div>

            <div class="row">
              <input type="email" :placeholder="t.contact.form.email" />
              <input type="text" :placeholder="t.contact.form.matter" />
            </div>

            <textarea rows="6" :placeholder="t.contact.form.message"></textarea>

            <div class="row">
              <select>
                <option>{{ t.contact.form.callback }}</option>
              </select>

              <button type="submit">{{ t.contact.form.submit }}</button>
            </div>
          </form>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d889.9981843106182!2d75.74225448387038!3d26.84018330566682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5098372d593%3A0x6486bf2ec2f8b7b9!2sLogicmines%20Infotech%20LLP!5e0!3m2!1sen!2sin!4v1778155950995!5m2!1sen!2sin" class="map-frame" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "../../i18n";

const { t } = useI18n();

const contactPoints = computed(() => [
  {
    icon: "📍",
    title: t.value.contact.labels.address,
    text: t.value.contact.address,
  },
  {
    icon: "📞",
    title: t.value.contact.labels.phone,
    text: t.value.contact.phone,
  },
  {
    icon: "✉",
    title: t.value.contact.labels.email,
    text: t.value.contact.email,
  },
  {
    icon: "🕒",
    title: t.value.contact.labels.hours,
    text: t.value.contact.hours,
  },
]);
</script>

<style scoped>
.contact {
  padding: 40px 0;
  background: var(--bg);
  transition: background 0.35s ease;
}

.map-frame {
  width: 100%;
  height: 225px;
  border: 0;
  border-radius: 12px;
  display: block;
}

.contact-shell {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 28px;
  padding: 28px;
  border-radius: 28px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
}

.tag {
  display: inline-block;
  color: var(--gold);
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 20px;
}

.contact-info h2 {
  font-size: 48px;
  line-height: 1.15;
  margin-bottom: 16px;
}

.intro {
  color: var(--muted);
  line-height: 1.8;
  margin-bottom: 26px;
}

.contact-points {
  display: grid;
  gap: 16px;
}

.point {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.point-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(216, 154, 92, 0.12);
  flex-shrink: 0;
}

.point h3 {
  font-size: 16px;
  margin-bottom: 4px;
}

.point p {
  color: var(--muted);
  line-height: 1.6;
}

.contact-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 26px;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid rgba(216, 154, 92, 0.18);
  background: rgba(216, 154, 92, 0.04);
}

.contact-note p {
  color: var(--muted);
  line-height: 1.7;
}

/* FORM */
.contact-form-wrap {
  padding: 24px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.04);
}

.contact-form .row {
  display: flex;
  gap: 14px;
  margin-bottom: 14px;
}

input,
textarea,
select {
  width: 100%;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  padding: 14px;
  color: var(--heading);
  outline: none;
}

textarea {
  resize: none;
  margin-bottom: 14px;
}

button {
  min-width: 220px;
  border: none;
  border-radius: 12px;
  background: var(--gold);
  color: #111;
  font-weight: 700;
  cursor: pointer;
}

/* @media (max-width: 992px) {
  .contact-shell {
    grid-template-columns: 1fr;
  }

  .contact-info {
    text-align: center;
  }
}

@media (max-width: 768px) {
  .contact {
    padding: 80px 0;
  }

  .contact-info h2 {
    font-size: 38px;
  }

  .contact-form .row {
    flex-direction: column;
  }

  button {
    width: 100%;
    min-width: 100%;
    padding: 14px;
  }
} */

/* =========================
   TABLET
========================= */

@media (max-width: 992px) {
  .contact-shell {
    grid-template-columns: 1fr;

    padding: 24px;
  }

  .contact-info {
    text-align: center;
  }

  .contact-info h2 {
    font-size: 42px;
  }

  .contact-points {
    gap: 18px;
  }

  .point {
    text-align: left;
  }
}

/* =========================
   MOBILE
========================= */

@media (max-width: 768px) {
  .contact {
    padding: 70px 0;
  }

  .contact-shell {
    padding: 20px;

    border-radius: 22px;

    gap: 24px;
  }

  .contact-info h2 {
    font-size: 34px;

    line-height: 1.2;
  }

  .intro {
    font-size: 15px;

    line-height: 1.7;
  }

  .contact-form-wrap {
    padding: 18px;
  }

  .contact-form .row {
    flex-direction: column;
  }

  input,
  textarea,
  select {
    font-size: 15px;

    padding: 13px;
  }

  button {
    width: 100%;
    min-width: 100%;

    padding: 14px;
  }

  /* IMPORTANT FIX */

  .point {
    align-items: flex-start;

    gap: 12px;
  }

  .point div {
    min-width: 0;

    width: 100%;
  }

  .point h3 {
    font-size: 15px;

    word-break: break-word;
  }

  .point p {
    font-size: 14px;

    line-height: 1.6;

    word-break: break-word;

    overflow-wrap: anywhere;
  }

  .contact-note {
    padding: 14px;
  }

  .contact-note p {
    font-size: 14px;

    line-height: 1.6;

    word-break: break-word;
  }
}

/* =========================
   SMALL MOBILE
========================= */

@media (max-width: 480px) {
  .contact-shell {
    padding: 16px;

    border-radius: 18px;
  }

  .contact-info h2 {
    font-size: 28px;
  }

  .tag {
    font-size: 12px;
  }

  .intro {
    font-size: 14px;
  }

  .point-icon {
    width: 38px;
    height: 38px;

    font-size: 14px;
  }

  .point h3 {
    font-size: 14px;
  }

  .point p {
    font-size: 13px;
  }

  input,
  textarea,
  select {
    font-size: 14px;
  }

  button {
    font-size: 14px;
  }
}
</style>
