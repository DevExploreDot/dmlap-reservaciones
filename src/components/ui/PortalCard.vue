<template>
  <component
    :is="isExternal ? 'a' : 'router-link'"
    :to="!isExternal ? to : undefined"
    :href="isExternal ? href : undefined"
    :target="isExternal ? '_blank' : undefined"
    class="group relative flex w-full items-center justify-between rounded-3xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg overflow-hidden"
    :class="[
      variant === 'black'
        ? 'glass-dark p-5 bg-[#1e1914]/65 border border-white/10'
        : 'glass-light px-5 py-4 bg-white/25 border border-white/40'
    ]"
  >
    <div class="flex items-center gap-5">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
        :class="[
          variant === 'black'
            ? 'border-primary/30 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white'
            : 'border-primary/20 bg-white/50 text-primary'
        ]"
      >
        <slot name="icon">
          <Icon :icon="icon" class="text-xl" />
        </slot>
      </div>

      <div class="flex flex-col text-left">
        <span
          class="font-display text-lg font-semibold tracking-wide transition-colors"
          :class="variant === 'black' ? 'text-white' : 'text-[#1c1917]'"
        >
          {{ title }}
        </span>
        <span
          v-if="subtitle"
          class="font-display text-[10px] uppercase tracking-widest opacity-60"
          :class="variant === 'black' ? 'text-white' : 'text-slate-600'"
        >
          {{ subtitle }}
        </span>
      </div>
    </div>

    <div
      class="flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1"
      :class="variant === 'black' ? 'bg-white/40 group-hover:text-[#f6932a]' : 'text-[#f5f6f8] group-hover:text-[#C27B2E]'"
    >
      <Icon
        :icon="isExternal ? 'lucide:arrow-up-right' : 'lucide:chevron-right'"
        class="text-lg transition-transform duration-300 group-hover:translate-x-1"
      />
    </div>
  </component>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

interface Props {
  title: string;
  subtitle?: string;
  icon?: string;
  variant?: 'light' | 'black';
  to?: string;
  href?: string;
  isExternal?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'light',
  icon: 'lucide:star', // Icono por defecto de la librería
  isExternal: false
});
</script>

<style scoped>
.glass-dark {
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.glass-light {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
a, .router-link-active{
  text-decoration: none;
  display: flex;
  cursor:  pointer !important;
}
</style>
