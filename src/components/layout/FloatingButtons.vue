<template>
  <a
    href="https://wa.me/919999999999?text=Hello%20I%20would%20like%20to%20book%20a%20consultation"
    target="_blank"
    rel="noopener noreferrer"
    class="whatsapp-float"
    aria-label="Chat on WhatsApp"
  >
    <!-- animated rings -->
    <span class="ring ring-1"></span>
    <span class="ring ring-2"></span>
    <span class="ring ring-3"></span>

    <!-- real whatsapp icon -->
    <svg viewBox="0 0 32 32" class="whatsapp-icon" aria-hidden="true">
      <path
        d="M19.11 17.23c-.27-.13-1.58-.78-1.83-.87-.24-.09-.42-.13-.6.14-.18.27-.69.87-.85 1.05-.16.18-.31.2-.58.07-.27-.13-1.12-.41-2.14-1.31-.79-.7-1.32-1.57-1.48-1.84-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.82-1.98-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.72.34-.24.27-.94.92-.94 2.24s.96 2.6 1.09 2.78c.13.18 1.88 2.87 4.55 4.02.64.28 1.14.44 1.53.56.64.2 1.22.17 1.68.1.51-.08 1.58-.65 1.8-1.28.22-.63.22-1.17.16-1.28-.07-.11-.24-.18-.51-.31z"
        fill="white"
      />
      <path
        d="M16.02 3.2c-7.07 0-12.8 5.7-12.8 12.74 0 2.24.59 4.43 1.71 6.35L3 29l6.91-1.8a12.87 12.87 0 0 0 6.11 1.55h.01c7.06 0 12.79-5.7 12.79-12.74 0-3.4-1.33-6.6-3.76-9C22.64 4.55 19.43 3.2 16.02 3.2zm0 23.4h-.01a10.7 10.7 0 0 1-5.44-1.49l-.39-.23-4.1 1.07 1.09-3.99-.25-.41a10.55 10.55 0 0 1-1.62-5.61c0-5.86 4.79-10.63 10.69-10.63 2.86 0 5.54 1.1 7.56 3.11a10.53 10.53 0 0 1 3.13 7.52c0 5.86-4.8 10.66-10.66 10.66z"
        fill="white"
      />
    </svg>
  </a>
</template>

<style scoped>
.whatsapp-float {
  position: fixed;
  right: 22px;
  bottom: 22px;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: #25d366;
  display: grid;
  place-items: center;
  text-decoration: none;
  z-index: 999;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  overflow: visible;
}

.whatsapp-float:hover {
  transform: translateY(-4px) scale(1.06);
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.34);
}

.whatsapp-icon {
  width: 30px;
  height: 30px;
  position: relative;
  z-index: 5;
}

/* animated glow rings */

/* shared ring styles */
.ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid rgba(37, 211, 102, 0.45);
  animation: pulseRing 2.8s linear infinite;
  z-index: 1;
}

/* only unique properties per ring */
.ring-1 {
  width: 72px;
  height: 72px;
  animation-delay: 0s;
}
.ring-2 {
  width: 88px;
  height: 88px;
  animation-delay: 0.8s;
}
.ring-3 {
  width: 104px;
  height: 104px;
  animation-delay: 1.6s;
}

@keyframes pulseRing {
  0% {
    transform: scale(0.82);
    opacity: 0.8;
  }
  70% {
    transform: scale(1.08);
    opacity: 0.18;
  }
  100% {
    transform: scale(1.22);
    opacity: 0;
  }
}
</style>
