import { ref, computed } from 'vue'
import en from './en'
import hi from './hi'

const currentLang = ref('HI')

const messages = {
  EN: en,
  HI: hi
}

const t = computed(() => messages[currentLang.value])

const switchLanguage = () => {
  currentLang.value = currentLang.value === 'EN' ? 'HI' : 'EN'
}

export function useI18n() {
  return {
    currentLang,
    t,
    switchLanguage
  }
}
