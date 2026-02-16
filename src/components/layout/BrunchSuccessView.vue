<template>
  <div class="flex-grow flex flex-col items-center justify-center py-10 md:py-16 text-center animate-in fade-in zoom-in duration-700">

    <div v-if="isWpSent" class="space-y-4 md:space-y-6 max-w-sm md:max-w-md">
      <h2 class="text-2xl md:text-3xl lg:text-4xl font-serif italic font-black text-stone-900 tracking-tight leading-tight">
        ¡Todo listo, <br class="md:hidden"> {{ response?.data.name.split(' ')[0] }}!
      </h2>

      <div class="h-px w-10 md:w-16 bg-primary mx-auto opacity-70"></div>

      <p class="text-[14px] md:text-[16px] text-stone-500 leading-relaxed italic px-4">
        Tu reserva de Brunch ha sido recibida. <br>
        <span class="text-stone-800 font-bold not-italic border-b border-primary/30">
          Revisa tu WhatsApp:
        </span>
        te enviamos los detalles para el pago de tus
        <span class="text-stone-800 font-bold not-italic">manillas de acceso</span>
        para que evites filas el día del evento.
      </p>
    </div>

    <div v-else class="space-y-4 md:space-y-6 max-w-sm md:max-w-md">
      <h2 class="text-2xl md:text-3xl lg:text-4xl font-serif italic font-black text-stone-900 tracking-tight leading-tight">
        ¡Casi listo, {{ response?.data.name.split(' ')[0] }}!
      </h2>

      <div class="h-px w-10 md:w-16 bg-primary mx-auto opacity-70"></div>

      <p class="text-[13px] md:text-[15px] text-stone-500 leading-relaxed italic px-4">
        Tu reserva se guardó, pero tuvimos un problema técnico para avisar al encargado.
        <br><br>
        <span class="text-stone-800 font-bold not-italic">¿Podrías enviarla manualmente por WhatsApp?</span>
        Así coordinamos tu pago para entregarte las manillas sin filas.
      </p>

      <div class="pt-4">
        <a :href="whatsappLink" target="_blank"
           class="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 rounded-full font-bold uppercase text-[11px] tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-green-200/50">
          <Icon icon="logos:whatsapp-icon" class="text-xl" />
          Confirmar por WhatsApp
        </a>
      </div>
    </div>

    <button @click="emit('reset')"
      class="mt-12 md:mt-16 text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] text-stone-400 hover:text-primary transition-all flex items-center gap-2 group">
      <Icon
        icon="lucide:rotate-ccw"
        class="text-[10px] md:text-[12px] group-hover:rotate-180 transition-transform duration-500"
      />
      Nueva Reserva
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Icon } from '@iconify/vue'
import { SettingService } from '@/services/whatsappService'
import type { BrunchResponse } from "@/types/Buffet/Brunch"

const props = defineProps<{
  response: BrunchResponse | null
}>()

const emit = defineEmits(['reset'])

const isWpSent = computed(() => props.response?.send_wp === true)
const notifyPhone = ref<string | undefined>('')

const whatsappLink = computed(() => {
  if (!props.response?.data || !notifyPhone.value) return '#'

  const d = props.response.data
  const message = encodeURIComponent(
    `*RESERVA DE BRUNCH - ENVÍO MANUAL*\n\n` +
    `👤 *Cliente:* ${d.name}\n` +
    `📞 *Teléfono:* ${d.phone}\n` +
    `👥 *Pax:* ${d.amount} personas\n` +
    `📅 *Fecha:* ${formatDate(d.date_branch)}\n` +
    `⏰ *Hora:* ${d.time_branch?.slice(0, 5)}\n` +
    `✨ *Evento:* ${d.type}\n\n` +
    `*Deseo coordinar el pago de mis manillas para evitar filas.*`
  )

  return `https://wa.me/${notifyPhone.value}?text=${message}`
})

onMounted(async () => {
  const setting = await SettingService.getSettings();
  if(setting.length > 0){
    notifyPhone.value = setting[0]?.whatsapp_notify
  }
})

const formatDate = (dateStr: string | null | undefined): string => {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
}
</script>
