<template>
  <section class="footer-cta">
    <div class="container">
      <div class="footer-cta-box">
        <div class="footer-cta-content">
          <span class="tag">{{ t.footerCta.overline }}</span>
          <h2>{{ t.footerCta.title }}</h2>
          <p>{{ t.footerCta.text }}</p>
        </div>

        <div class="footer-cta-actions">
          <PrimaryButton href="#contact">
            {{ t.footerCta.primaryCta }}
          </PrimaryButton>

          <PrimaryButton href="#contact" variant="outline">
            {{ t.footerCta.secondaryCta }}
          </PrimaryButton>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import PrimaryButton from '../common/PrimaryButton.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<style scoped>
.footer-cta {
  padding: 0 0 90px;
  background: var(--bg);
}

.footer-cta-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 34px;
  border-radius: 28px;
  border: 1px solid rgba(216,154,92,0.18);
  background:
    linear-gradient(135deg, rgba(216,154,92,0.08), rgba(255,255,255,0.02));
}

.tag {
  display: inline-block;
  color: var(--gold);
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 12px;
}

.footer-cta-content h2 {
  font-size: 42px;
  line-height: 1.15;
  margin-bottom: 12px;
  max-width: 620px;
}

.footer-cta-content p {
  color: var(--muted);
  line-height: 1.8;
  max-width: 640px;
}

.footer-cta-actions {
  display: flex;
  align-items: center;
}

.footer-cta-actions .primary-btn + .primary-btn {
  margin-left: 10px;
}

@media (max-width: 992px) {
  .footer-cta-box {
    flex-direction: column;
    text-align: center;
  }

  .footer-cta-content h2,
  .footer-cta-content p {
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .footer-cta {
    padding-bottom: 70px;
  }

  .footer-cta-content h2 {
    font-size: 34px;
  }

  .footer-cta-actions {
    flex-direction: column;
    width: 100%;
  }

  .footer-cta-actions .primary-btn {
    width: 100%;
    justify-content: center;
  }

  .footer-cta-actions .primary-btn + .primary-btn {
    margin-left: 0;
    margin-top: 12px;
  }
}
</style>
