<!-- <template>
  <Navbar />
  <HeroSection />
  <TrustStrip />
  <AboutSection />
  <PracticeAreas />
  <TestimonialsSection />
  <ContactSection />
  <Footer />
  <FloatingButtons />
</template>

<script setup>
import Navbar from './components/layout/SiteNavbar.vue'
import HeroSection from './components/sections/HeroSection.vue'
import TrustStrip from './components/sections/TrustStrip.vue'
import AboutSection from './components/sections/AboutSection.vue'
import PracticeAreas from './components/sections/PracticeAreas.vue'
import TestimonialsSection from './components/sections/TestimonialsSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import Footer from './components/layout/SiteFooter.vue'
import FloatingButtons from './components/layout/FloatingButtons.vue'
</script> -->

<!-- <template>
  <div id="app">
    <Navbar />
    <MainLayout />
    <Footer />
    <FloatingButtons />
  </div>
</template>

<script setup>
import Navbar from './components/layout/SiteNavbar.vue'
import MainLayout from './components/layout/MainLayout.vue'
import Footer from './components/layout/SiteFooter.vue'
import FloatingButtons from './components/layout/FloatingButtons.vue'
</script> -->

<template>
  <div id="app">

    <!-- Global Background -->
    <div class="animated-bg"></div>

    <!-- Main Website -->
    <div class="site-content">
      <Navbar />
      <MainLayout />
      <Footer />
      <FloatingButtons />
    </div>

  </div>
</template>

<script setup>
import Navbar from './components/layout/SiteNavbar.vue'
import MainLayout from './components/layout/MainLayout.vue'
import Footer from './components/layout/SiteFooter.vue'
import FloatingButtons from './components/layout/FloatingButtons.vue'
</script>
