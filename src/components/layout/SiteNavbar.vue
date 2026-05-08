<template>
  <header class="navbar">

    <div class="container nav-wrap">

      <!-- LOGO -->
      <a href="#home" class="logo">
        <div class="logo-box">⚖</div>

        <div>
          <h3>{{ t.brand.name }}</h3>
          <span>{{ t.brand.title }}</span>
        </div>
      </a>

      <!-- DESKTOP NAV -->
      <nav class="nav-links">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="item.href"
          :class="{ active: activeSection === item.id }"
          @click="handleNavClick(item.id)"
        >
          {{ t.navbar[item.key] }}
        </a>
      </nav>

      <!-- RIGHT ACTIONS -->
      <div class="nav-actions">

        <!-- LANGUAGE -->
        <div class="lang-switch">

          <div
            class="lang-slider"
            :class="{ hindi: currentLang === 'HI' }"
          ></div>

          <button
            :class="{ active: currentLang === 'EN' }"
            @click="setLanguage('EN')"
            type="button"
          >
            EN
          </button>

          <button
            :class="{ active: currentLang === 'HI' }"
            @click="setLanguage('HI')"
            type="button"
          >
            हिंदी
          </button>

        </div>

        <!-- THEME -->
        <!-- <button class="theme-toggle" @click="toggleTheme">

          <span
            class="theme-thumb"
            :class="{ light: isLight }"
          >
            {{ isLight ? '☀' : '☾' }}
          </span>

        </button> -->

        <!-- MOBILE BUTTON -->
        <button class="menu-toggle" @click.stop="toggleMenu">
          ☰
        </button>

        <!-- MOBILE MENU -->
        <div
          class="mobile-menu"
          :class="{ open: isMenuOpen }"
        >

          <a
            v-for="item in navItems"
            :key="item.id"
            :href="item.href"
            :class="{ active: activeSection === item.id }"
            @click="handleNavClick(item.id, true)"
          >
            {{ t.navbar[item.key] }}
          </a>

        </div>

      </div>
    </div>

  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from '../../i18n'

const { currentLang, t } = useI18n()

const setLanguage = (lang) => {
  currentLang.value = lang
}

const isLight = ref(false)
const activeSection = ref('home')
const isMenuOpen = ref(false)

const navItems = [
  { id: 'home', key: 'home', href: '#home' },
  { id: 'about', key: 'about', href: '#about' },
  { id: 'practice', key: 'practiceAreas', href: '#practice' },
  { id: 'case-highlights', key: 'ourTeam', href: '#case-highlights' },
  { id: 'contact', key: 'contact', href: '#contact' }
]

// const toggleTheme = () => {

//   isLight.value = !isLight.value

//   document.documentElement.classList.toggle('light-theme')
// }

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleNavClick = (id, shouldCloseMenu = false) => {

  activeSection.value = id

  if (shouldCloseMenu) {
    closeMenu()
  }
}

const handleScroll = () => {

  const scrollPosition = window.scrollY + 150

  let current = 'home'

  navItems.forEach((item) => {

    const section = document.querySelector(item.href)

    if (section && scrollPosition >= section.offsetTop) {
      current = item.id
    }
  })

  activeSection.value = current
}

const handleHashChange = () => {

  const id = window.location.hash.replace('#', '')

  const matchedItem = navItems.find(
    (item) => item.id === id
  )

  if (matchedItem) {
    activeSection.value = matchedItem.id
  }
}

/* CLICK OUTSIDE CLOSE */

const handleOutsideClick = (e) => {

  const menu = document.querySelector('.mobile-menu')
  const button = document.querySelector('.menu-toggle')

  if (
    isMenuOpen.value &&
    menu &&
    !menu.contains(e.target) &&
    !button.contains(e.target)
  ) {
    closeMenu()
  }
}

onMounted(() => {

  window.addEventListener('scroll', handleScroll)

  window.addEventListener(
    'hashchange',
    handleHashChange
  )

  document.addEventListener(
    'click',
    handleOutsideClick
  )

  if (
    document.documentElement.classList.contains(
      'light-theme'
    )
  ) {
    isLight.value = true
  }

  handleScroll()
  handleHashChange()
})

onBeforeUnmount(() => {

  window.removeEventListener(
    'scroll',
    handleScroll
  )

  window.removeEventListener(
    'hashchange',
    handleHashChange
  )

  document.removeEventListener(
    'click',
    handleOutsideClick
  )
})
</script>

<style scoped>
.navbar{
  position:sticky;
  top:0;
  z-index:9999;

  padding:18px 0;

  background:rgba(8,16,30,0.82);

  backdrop-filter:blur(14px);

  border-bottom:
    1px solid rgba(255,255,255,0.05);
}

.light-theme .navbar{
  background:rgba(255,255,255,0.82);
}

.nav-wrap{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:20px;
}

/* LOGO */

.logo{
  display:flex;
  align-items:center;
  gap:12px;

  flex-shrink:0;
}

.logo-box{
  width:42px;
  height:42px;

  border-radius:10px;

  background:var(--gold);

  display:grid;
  place-items:center;

  color:#111;

  font-size:20px;
}

.logo h3{
  font-size:16px;
  line-height:1.2;
}

.logo span{
  font-size:12px;
  color:var(--muted);
}

/* DESKTOP NAV */

.nav-links{
  display:flex;
  align-items:center;
  gap:28px;
  margin: auto;
}

.nav-links a{
  position:relative;

  color:var(--muted);

  padding-bottom:6px;

  transition:0.3s ease;
}

.nav-links a:hover,
.nav-links a.active{
  color:var(--heading);
}

.nav-links a::after{
  content:"";

  position:absolute;

  left:0;
  bottom:-4px;

  width:0%;
  height:2px;

  background:var(--gold);

  transition:0.3s ease;
}

.nav-links a:hover::after,
.nav-links a.active::after{
  width:100%;
}

/* ACTIONS */

.nav-actions{
  display:flex;
  align-items:center;
  gap:12px;

  margin-left:auto;

  position:relative;
}

/* LANGUAGE */

.lang-switch{
  position:relative;

  width:120px;
  height:44px;

  display:flex;
  align-items:center;

  border-radius:999px;

  overflow:hidden;

  background:rgba(255,255,255,0.04);

  border:1px solid var(--border);
}

.lang-switch button{
  flex:1;

  height:100%;

  border:none;

  background:transparent;

  color:var(--muted);

  cursor:pointer;

  z-index:2;
}

.lang-switch button.active{
  color:#111;
  font-weight:700;
}

.lang-slider{
  position:absolute;

  left:4px;
  top:4px;

  width:52px;
  height:34px;

  border-radius:999px;

  background:var(--gold);

  transition:0.35s ease;
}

.lang-slider.hindi{
  transform:translateX(58px);
}

/* THEME */

.theme-toggle{
  position:relative;

  width:58px;
  height:44px;

  border:none;

  border-radius:999px;

  background:rgba(255,255,255,0.04);

  border:1px solid var(--border);

  cursor:pointer;
}

.theme-thumb{
  position:absolute;

  left:4px;
  top:4px;

  width:34px;
  height:34px;

  border-radius:50%;

  background:var(--gold);

  display:grid;
  place-items:center;

  color:#111;

  transition:0.35s ease;
}

.theme-thumb.light{
  transform:translateX(16px);
}

/* MENU BUTTON */

.menu-toggle{
  display:none;

  width:46px;
  height:46px;

  border:none;

  border-radius:12px;

  background:rgba(255,255,255,0.06);

  color:var(--heading);

  font-size:22px;

  cursor:pointer;
}

/* MOBILE FLOATING MENU */

.mobile-menu{

  position:absolute;

  top:62px;
  right:0;

  width:220px;

  padding:18px;

  border-radius:18px;

  background:rgba(8,16,30,0.96);

  backdrop-filter:blur(18px);

  border:
    1px solid rgba(255,255,255,0.06);

  display:flex;
  flex-direction:column;

  gap:18px;

  opacity:0;
  visibility:hidden;

  transform:
    translateY(-10px)
    scale(0.96);

  transition:all 0.25s ease;

  z-index:9999;

  box-shadow:
    0 20px 60px rgba(0,0,0,0.35);
}

/* LIGHT MODE */

.light-theme .mobile-menu{

  background:rgba(255,255,255,0.96);

  border:
    1px solid rgba(0,0,0,0.06);
}

/* OPEN */

.mobile-menu.open{

  opacity:1;
  visibility:visible;

  transform:
    translateY(0)
    scale(1);
}

/* LINKS */

.mobile-menu a{

  color:var(--heading);

  text-decoration:none;

  font-size:15px;

  padding-bottom:10px;

  border-bottom:
    1px solid rgba(255,255,255,0.06);
}

.light-theme .mobile-menu a{

  border-bottom:
    1px solid rgba(0,0,0,0.06);
}

.mobile-menu a:last-child{
  border-bottom:none;
}

/* RESPONSIVE */

@media(max-width:992px){

  .nav-links{
    display:none;
  }

  .menu-toggle{
    display:grid;
    place-items:center;
  }
}

@media(max-width:768px){

  .navbar{
    padding:14px 0;
  }

  .logo h3{
    font-size:14px;
  }

  .logo span{
    font-size:11px;
  }

  .lang-switch{
    width:100px;
    height:40px;
  }

  .lang-slider{
    width:44px;
    height:30px;
  }

  .lang-slider.hindi{
    transform:translateX(48px);
  }

  .theme-toggle{
    width:52px;
    height:40px;
  }

  .theme-thumb{
    width:30px;
    height:30px;
  }

  .theme-thumb.light{
    transform:translateX(14px);
  }
}

@media(max-width:480px){

  .nav-wrap{
    gap:8px;
  }

  .logo h3{
    font-size:13px;
  }

  .logo span{
    font-size:10px;
  }

  .lang-switch{
    width:90px;
  }

  .lang-switch button{
    font-size:12px;
  }

  .mobile-menu{
    width:220px;
  }
}
</style>
