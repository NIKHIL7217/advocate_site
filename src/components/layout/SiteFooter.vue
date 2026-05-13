<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <!-- BRAND -->
        <div class="footer-brand">
          <a href="#home" class="brand">
            <div class="brand-box">⚖</div>
            <div>
              <h3>{{ t.brand.name }}</h3>
              <span>{{ t.brand.title }}</span>
            </div>
          </a>

          <p>{{ t.footer.about }}</p>
        </div>

        <!-- LINKS -->
        <div class="footer-col">
          <h4>{{ t.footer.linksTitle }}</h4>
          <a href="#home">{{ t.navbar.home }}</a>
          <a href="#about">{{ t.navbar.about }}</a>
          <a href="#practice">{{ t.navbar.practiceAreas }}</a>
          <a href="#contact">{{ t.navbar.contact }}</a>
        </div>

        <!-- PRACTICE -->
        <div class="footer-col">
          <h4>{{ t.footer.practiceTitle }}</h4>
          <a
            href="#practice"
            v-for="(item, index) in t.practiceAreas.areas.slice(0, 4)"
            :key="index"
          >
            {{ item.title }}
          </a>
        </div>

        <!-- CONTACT -->
        <div class="footer-col">
          <h4>{{ t.footer.contactTitle }}</h4>
          <a :href="`tel:${t.contact.phone}`">{{ t.contact.phone }}</a>
          <a :href="`mailto:${t.contact.email}`">{{ t.contact.email }}</a>
          <a href="#contact">{{ t.contact.address }}</a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© {{ new Date().getFullYear() }} {{ t.footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<style scoped>
.footer {
  padding-top: 30px;
  background: var(--footer-bg);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 0.9fr 1fr;
  gap: 30px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.brand-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--gold);
  color: #111;
  font-size: 18px;
  flex-shrink: 0;
}

.brand h3 {
  font-size: 16px;
  line-height: 1.2;
}

.brand span {
  color: var(--muted);
  font-size: 12px;
}

.footer-brand p {
  color: var(--muted);
  line-height: 1.8;
  max-width: 320px;
}

.footer-col h4 {
  font-size: 16px;
  margin-bottom: 16px;
}

.footer-col a {
  display: block;
  color: var(--muted);
  margin-bottom: 10px;
  line-height: 1.7;
  transition: var(--transition);
}

.footer-col a:hover {
  color: var(--gold);
}

.footer-bottom {
  padding: 22px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  text-align: center;
}

.footer-bottom p {
  color: var(--muted);
  font-size: 14px;
}

@media (max-width: 992px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .footer {
    padding-top: 70px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .brand {
    justify-content: center;
  }

  .footer-brand p {
    max-width: 100%;
  }
}
</style>
