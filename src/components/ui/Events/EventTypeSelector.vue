<template>
  <div class="flex flex-col items-center w-full py-4">
    <header class="mb-8 text-center">
      <span class="text-[9px] font-sans font-black uppercase tracking-ultra-wide text-stone-400 block">
        Selecciona el tipo de evento
      </span>
    </header>

    <div class="grid grid-cols-3 md:grid-cols-3 gap-4 w-full max-w-2xl">
      <button
        v-for="item in items"
        :key="item.id"
        @click="$emit('update:modelValue', item.type)"
        type="button"
        :class="[
          'relative px-4 py-7 rounded-2xl transition-all duration-300 border-2 flex flex-col items-center justify-center gap-3',
          modelValue === item.type
            ? 'border-[#C27B2E] bg-white shadow-md'
            : 'bg-white border-stone-100 text-stone-400 hover:border-stone-200'
        ]"
      >
        <div
          :class="[
            'w-1.5 h-1.5 rounded-full transition-colors duration-300',
            modelValue === item.type ? 'bg-stone-900' : 'bg-stone-100'
          ]"
        ></div>

        <span
          :class="[
            'text-[10px] font-bold uppercase tracking-[0.1em] transition-colors',
            modelValue === item.type ? 'text-stone-900' : 'text-stone-400'
          ]"
        >
          {{ item.type }}
        </span>

        <Icon
          v-if="modelValue === item.type"
          icon="lucide:check-circle-2"
          class="absolute top-3 right-3 w-4 h-4 text-[#C27B2E]"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EventType } from '@/types/Events/events-type';
import { Icon } from '@iconify/vue'

defineProps<{
  modelValue: string
  items: EventType[]
}>()

defineEmits(['update:modelValue'])
</script>
