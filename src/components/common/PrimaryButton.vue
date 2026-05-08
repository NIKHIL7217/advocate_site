<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    class="primary-btn"
    :class="variant"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'filled'
  },
  type: {
    type: String,
    default: 'button'
  },
  href: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  text-decoration: none;
  padding: 14px 28px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  transition: var(--transition);
  border: 1px solid transparent;
  box-shadow: 0 0 0 1px transparent;
}

/* FILLED */
.primary-btn.filled {
  background: var(--gold);
  color: #111;
  border-color: var(--gold);
  box-shadow: 0 0 0 1px rgba(216,154,92,0.18);
}

.primary-btn.filled:hover {
  background: var(--gold-dark);
  transform: translateY(-2px);
}

/* OUTLINE */
.primary-btn.outline {
  background: transparent;
  border: 1px solid var(--gold);
  color: var(--heading);
  box-shadow: inset 0 0 0 1px rgba(216,154,92,0.12);
  margin-left: 10px;
}

.primary-btn.outline:hover {
  background: var(--gold);
  color: #111;
  transform: translateY(-2px);
}
</style>
