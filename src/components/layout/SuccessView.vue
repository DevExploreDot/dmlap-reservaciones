<template>
  <div class="w-full max-w-md mx-auto animate-in fade-in zoom-in duration-500 py-6">

    <div v-if="isWpSent" class="space-y-6">
      <div class="bg-white rounded-3xl  overflow-hidden">

        <div class="py-3 px-6 border-b border-stone-100 flex justify-between items-center">
          <span class="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold">Referencia</span>
          <span class="font-mono text-sm font-bold text-stone-800">CN-{{ props.reservationData?.data.codigo }}</span>
        </div>

        <div class="p-8 space-y-8">
          <div class="text-center space-y-1">
            <p class="text-[10px] text-primary uppercase tracking-[0.2em] font-bold">Reserva confirmada</p>
            <div class="h-px w-10 bg-primary mx-auto my-2 opacity-50"></div>
          </div>

          <div class="grid grid-cols-3 gap-2 border-y border-dashed border-stone-200 py-6">
            <div class="text-center space-y-1">
              <p class="text-[8px] uppercase tracking-tighter text-stone-400 font-black">Fecha</p>
              <p class="text-[11px] font-bold text-stone-800 capitalize">{{ formatDateShort(props.reservationData?.data.booking_date) }}</p>
            </div>
            <div class="text-center space-y-1 border-x border-stone-100">
              <p class="text-[8px] uppercase tracking-tighter text-stone-400 font-black">Horario</p>
              <p class="text-[11px] font-bold text-stone-800">{{ props.reservationData?.data.booking_time.slice(0, 5) }}</p>
            </div>
            <div class="text-center space-y-1">
              <p class="text-[8px] uppercase tracking-tighter text-stone-400 font-black">Personas</p>
              <p class="text-[11px] font-bold text-stone-800">{{ props.reservationData?.data.guest_count }}</p>
            </div>
          </div>

          <p class="text-center text-[16px] text-stone-500 leading-relaxed italic">
            Hemos recibido tu reserva correctamente. Un agente se contactará si hay cambios. ¡Te esperamos!
          </p>
        </div>
      </div>
    </div>

    <div v-else class="flex flex-col items-center text-center space-y-6 px-4 py-8">

      <div class="space-y-3">
        <h2 class="font-serif italic text-3xl text-stone-900 leading-tight">¡Casi listo!</h2>
        <div class="h-px w-10 bg-primary mx-auto opacity-70"></div>

        <p class="text-[14px] md:text-[15px] text-stone-500 leading-relaxed italic px-4">
          Tu reserva se guardó, pero tuvimos un <span class="text-stone-800 font-bold not-italic">problema técnico</span> para avisar al encargado.
          <br><br>
          ¿Podrías enviarla manualmente por WhatsApp para asegurar tu mesa?
        </p>
      </div>

      <a :href="whatsappLink" target="_blank"
         class="w-full inline-flex items-center justify-center gap-3 bg-[#25D366] text-white py-5 rounded-full font-bold uppercase text-[11px] tracking-widest shadow-xl shadow-green-200/50 hover:scale-[1.02] transition-transform active:scale-95">
        <Icon icon="logos:whatsapp-icon" class="text-xl" />
        Enviar al encargado
      </a>
    </div>

    <div class="mt-8 pt-6 border-t border-stone-100 flex flex-col items-center gap-5">
      <button @click="emit('reset')" class="btn-confirm w-full flex items-center justify-center gap-2">
        <Icon icon="lucide:rotate-ccw" class="w-4 h-4" />
        Realizar otra reserva
      </button>

      <button @click="router.push('/')" class="back-link flex items-center gap-2 group">
        <Icon icon="lucide:home" class="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        Volver al Inicio
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
/* ... (Script permanece igual que el que tenías, solo asegúrate de importar lo necesario) ... */
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { SettingService } from '@/services/whatsappService'
import type { BookingResponse } from '@/types/Linktree/Booking-interfaceRequest'

const router = useRouter()
const props = defineProps<{
  reservationData: BookingResponse | null
}>()
const emit = defineEmits(['reset'])

const notifyPhone = ref<string>('')
const isWpSent = computed(() => props.reservationData?.send_wp === true)

const whatsappLink = computed(() => {
  if (!props.reservationData?.data || !notifyPhone.value) return '#'
  const d = props.reservationData.data
  const message = encodeURIComponent(
    `*RESERVA DE MESA - ENVÍO MANUAL*\n\n` +
    `📌 *Código:* CN-${d.codigo}\n` +
    `👤 *Cliente:* ${d.customer_name}\n` +
    `📅 *Fecha:* ${formatDate(d.booking_date)}\n` +
    `⏰ *Hora:* ${d.booking_time.slice(0, 5)}\n` +
    `👥 *Invitados:* ${d.guest_count} personas`
  )
  return `https://wa.me/${notifyPhone.value}?text=${message}`
})

onMounted(async () => {
  const settings = await SettingService.getSettings()
  if (settings?.length > 0) notifyPhone.value = settings[0]?.whatsapp_notify || ''
})

const formatDate = (d: string | undefined): string => {
  if (!d) return ''
  const date = new Date(d.split('T')[0] + 'T00:00:00')
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
}

const formatDateShort = (d: string | undefined): string => {
  if (!d) return ''
  const date = new Date(d.split('T')[0] + 'T00:00:00')
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '')
}
</script>
