<template>
  <footer class="mt-auto pt-12 pb-8 flex flex-col items-center gap-8 animate-fade-in-up">
    <div class="flex gap-6">
      <a
        v-for="link in socialLinks"
        :key="link.label"
        :href="link.url"
        target="_blank"
        class="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-110 active:scale-95 shadow-lg"
        :title="link.label"
      >
        <Icon :icon="link.icon" class="text-xl" />
      </a>
    </div>

    <div class="flex flex-col items-center gap-4 text-center">
      <div class="flex items-center gap-4">
        <span class="h-px w-6 bg-primary/40"></span>
        <p class="font-display text-[10px] uppercase tracking-[0.4em] text-white/60">
          Equipetrol • Santa Cruz
        </p>
        <span class="h-px w-6 bg-primary/40"></span>
      </div>

      <p class="font-display text-[9px] uppercase tracking-[0.2em] text-white/30">
        © {{ new Date().getFullYear() }} Casa Çuina
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';

const socialLinks = [
  {
    label: 'Instagram',
    icon: 'ri:instagram-line',
    url: 'https://instagram.com/casacuina'
  },
  {
    label: 'WhatsApp',
    icon: 'ri:whatsapp-line',
    url: 'https://wa.me/tu-numero'
  },
  {
    label: 'Ubicación',
    icon: 'ri:map-pin-2-line',
    url: 'https://goo.gl/maps/...'
  }
];
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 1.2s ease-out 0.8s backwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
