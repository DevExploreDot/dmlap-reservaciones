<template>
  <div class="min-h-screen bg-[#F9F8F6] font-sans antialiased flex flex-col items-center p-4 py-8">
    <LoadingOverlay :active="isSubmitting" message="Confirmando tu reserva" />
    <div class="fixed inset-0 z-0">
      <div class="h-full w-full bg-cover bg-center animate-ken-burns" :style="{
        backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop')`,
      }"></div>
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
    </div>
    <div
      class="w-full max-w-3xl bg-white backdrop-blur rounded-2xl shadow-[0_10px_30px_rgba(194,123,46,0.08)] overflow-hidden flex flex-col border border-[#E5E1DA]">
      <header class="pt-8 pb-4 flex flex-col text-center shrink-0">
        <div class="w-full max-w-[280px] md:max-w-[320px] px-6 mx-auto">
          <img src="@/assets/img/logo.png" alt="Casa Çuina Logo"
            class="w-full h-auto object-contain mix-blend-multiply" />
        </div>
                <div class="mt-4">
          <h2 class="text-primary text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
            Reserva
          </h2>
        </div>
      </header>
      <div class="px-8 mb-6">
        <div class="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C27B2E] to-transparent"></div>
      </div>

      <div class="px-6 md:px-8 pb-8 flex-1 flex flex-col">
        <Transition mode="out-in" enter-active-class="transition duration-500 ease-out"
          enter-from-class="opacity-0 translate-y-4" enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-300 ease-in" leave-from-class="opacity-100"
          leave-to-class="opacity-0 -translate-y-4">
          <div v-if="!isFinished" key="booking-form">
            <Stepper v-model:value="activeStep">
              <StepList
                class="relative flex justify-between items-center mb-8 bg-white border-[#E5E1DA] rounded-full h-9 overflow-hidden p-0.5">
                <Step :value="1" asChild>
                  <button @click="activeStep = 1" :class="[
                    'flex-1 h-full rounded-full transition-all duration-300 flex items-center justify-center mx-0.5',
                    activeStep === 1
                      ? 'bg-[#1e293b] text-white'
                      : form.guests
                        ? 'bg-[#c27b2e1a] text-[#1e293b]'
                        : 'bg-transparent text-[#94a3b8]',
                  ]">
                    <div class="flex items-center gap-2">
                      <!-- 🆕 ICONO AÑADIDO -->
                      <Icon icon="lucide:users" :class="[
                        'w-3.5 h-3.5',
                        activeStep === 1
                          ? 'text-white'
                          : form.guests
                            ? 'text-[#C27B2E]'
                            : 'text-[#94a3b8]',
                      ]" />
                      <!-- 🆕 TEXTO MEJORADO: Muestra solo número cuando está completado -->
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 1 ? 'PERSONAS' : form.guests ? form.guests : '' }}
                      </span>
                    </div>
                  </button>
                </Step>

                <Step :value="2" asChild>
                  <button @click="form.guests > 0 ? (activeStep = 2) : null" :class="[
                    'flex-1 h-full rounded-full transition-all duration-300 flex items-center justify-center mx-0.5',
                    activeStep === 2
                      ? 'bg-[#1e293b] text-white'
                      : form.date
                        ? 'bg-[#c27b2e1a] text-[#1e293b]'
                        : 'bg-transparent text-[#94a3b8]',
                    !form.guests && 'opacity-50 cursor-not-allowed',
                  ]">
                    <div class="flex items-center gap-2">
                      <!-- 🆕 ICONO AÑADIDO -->
                      <Icon icon="lucide:calendar" :class="[
                        'w-3.5 h-3.5',
                        activeStep === 2
                          ? 'text-white'
                          : form.date
                            ? 'text-[#C27B2E]'
                            : 'text-[#94a3b8]',
                      ]" />
                      <!-- 🆕 TEXTO MEJORADO: Muestra fecha abreviada cuando está completado -->
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 2 ? 'FECHA' : form.date ? formattedDateShort : '' }}
                      </span>
                    </div>
                  </button>
                </Step>

                <Step :value="3" asChild>
                  <button @click="form.date ? (activeStep = 3) : null" :class="[
                    'flex-1 h-full rounded-full transition-all duration-300 flex items-center justify-center mx-0.5',
                    activeStep === 3
                      ? 'bg-[#1e293b] text-white'
                      : form.time
                        ? 'bg-[#c27b2e1a] text-[#1e293b]'
                        : 'bg-transparent text-[#94a3b8]',
                    !form.date && 'opacity-50 cursor-not-allowed',
                  ]">
                    <div class="flex items-center gap-2">
                      <!-- 🆕 ICONO AÑADIDO -->
                      <Icon icon="lucide:clock" :class="[
                        'w-3.5 h-3.5',
                        activeStep === 3
                          ? 'text-white'
                          : form.time
                            ? 'text-[#C27B2E]'
                            : 'text-[#94a3b8]',
                      ]" />
                      <!-- 🆕 TEXTO MEJORADO: Muestra hora cuando está completado -->
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 3 ? 'HORA' : form.time ? form.time : '' }}
                      </span>
                    </div>
                  </button>
                </Step>

                <Step :value="4" asChild>
                  <button @click="form.time ? (activeStep = 4) : null" :class="[
                    'flex-1 h-full rounded-full transition-all duration-300 flex items-center justify-center mx-0.5',
                    activeStep === 4
                      ? 'bg-[#1e293b] text-white'
                      : form.customer.name && form.customer.phone
                        ? 'bg-[#F8F7F5] text-[#1e293b]'
                        : 'bg-transparent text-[#94a3b8]',
                    !form.time && 'opacity-50 cursor-not-allowed',
                  ]">
                    <div class="flex items-center gap-2">
                      <!-- 🆕 ICONO CAMBIADO: user en lugar de clipboard-list -->
                      <Icon icon="lucide:user" :class="[
                        'w-3.5 h-3.5',
                        activeStep === 4
                          ? 'text-white'
                          : form.customer.name && form.customer.phone
                            ? 'text-[#C27B2E]'
                            : 'text-[#94a3b8]',
                      ]" />
                      <!-- 🆕 TEXTO MEJORADO: Solo muestra "DATOS" cuando está activo -->
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 4 ? 'DATOS' : '' }}
                      </span>
                    </div>
                  </button>
                </Step>
              </StepList>

              <div class="min-h-0 flex flex-col items-center">
                <StepPanels class="w-full">
                  <StepPanel :value="1" class="animate-content mt-10">
                    <GuestStepper v-model="form.guests" :min="1" :max="50" />
                  </StepPanel>

                  <StepPanel :value="2" class="animate-content mt-5">
                    <DateStepper v-model="form.date as any" @update:modelValue="autoNext(3)" inline />
                  </StepPanel>

                  <StepPanel :value="3" class="animate-content mt-5">
                    <TimeStepper v-model="form.time" :selected-date="form.date" @update:modelValue="autoNext(4)"
                      :max-hour="23" :min-hour="9" />
                  </StepPanel>

                  <StepPanel :value="4" class="animate-content mt-5">
                    <div class="w-full max-w-2xl mx-auto px-4">
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                        <div class="col-span-1">
                          <BookingInput v-model="form.customer.name" label="Nombre Completo"
                            placeholder="Ej. Juan Pérez" required :max-characters="50" />
                        </div>

                        <div class="col-span-1">
                          <BookingInput v-model="form.customer.phone" label="Celular" placeholder="70000000"
                            :max-characters="8" type="tel" onlyNumbers required />
                        </div>

                        <div class="md:col-span-2">
                          <BookingInput v-model="form.customer.note" label="Nota Especial (opcional)" type="textarea"
                            placeholder="Alergias, cumpleaños, ubicación de mesa..." class="w-full"
                            :max-characters="255" />
                        </div>
                      </div>
                    </div>
                  </StepPanel>
                </StepPanels>
              </div>
            </Stepper>
            <footer class="mt-8 flex items-center justify-between w-full border-t border-[#E5E1DA] pt-6">
              <div class="min-w-[100px]">
                <button v-if="activeStep === 1" @click="goBackToHome" class="back-link flex items-center gap-2 group">
                  <Icon icon="lucide:chevron-left" class="w-4 h-4 transition-transform group-hover:rotate-90" />
                  Volver
                </button>
                <button v-if="activeStep > 1" @click="activeStep--" class="back-link flex items-center gap-2">
                  <Icon icon="lucide:chevron-left" class="w-4 h-4" />
                  Volver
                </button>
              </div>

              <div class="flex justify-end">

                <button v-if="activeStep === 1" @click="activeStep = 2" :disabled="!isStepValid" class="btn-next">
                  Elegir Fecha
                  <Icon icon="lucide:arrow-right" class="w-4 h-4 ml-2" />
                </button>

                <div v-if="activeStep === 2 || activeStep === 3"
                  class="text-[9px] text-stone-400 uppercase tracking-widest animate-pulse"></div>

                <button v-if="activeStep === 4" @click="onConfirm" :disabled="isSubmitting || !isStepValid"
                  class="btn-confirm min-w-[200px] flex items-center justify-center gap-2">
                  <template v-if="isSubmitting">
                    <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <span>Guardando...</span>
                  </template>

                  <template v-else>
                    <span>Confirmar Reserva</span>
                  </template>
                </button>
              </div>
            </footer>
          </div>
          <div v-else key="success-view">
            <SuccessView :reservation-data="lastResponse" @reset="resetStepper" ></SuccessView>
          </div>
        </Transition>
      </div>
    </div>

    <p class="mt-6 text-[8px] tracking-[0.2em] text-[#64748b]/60 uppercase">
      Experiencia de Casa Çuina
    </p>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import Stepper from 'primevue/stepper'
import StepList from 'primevue/steplist'
import StepPanels from 'primevue/steppanels'
import StepPanel from 'primevue/steppanel'
import Step from 'primevue/step'
import LoadingOverlay from '@/components/ui/LoadingOverlay.vue'

import GuestStepper from '@/components/booking/GuestStepper.vue'
import DateStepper from '@/components/booking/DateStepper.vue'
import TimeStepper from '@/components/booking/TimeStepper.vue'
import BookingInput from '@/components/booking/BookingInput.vue'
import { useReservation } from '@/composables/Booking/useReservation'
import { onMounted, ref } from 'vue'
import SuccessView from '@/components/layout/SuccessView.vue'
import type { BookingResponse } from '@/types/Linktree/Booking-interfaceRequest'
import { useRouter } from 'vue-router'

const {
  form,
  activeStep,
  isSubmitting,
  isStepValid,
  formattedDateShort,
  autoNext,
  handleConfirmBooking,
} = useReservation()
const isFinished = ref(false)
const lastResponse = ref<BookingResponse | null>(null)
const router  = useRouter()

const onConfirm = async () => {
  const response = await handleConfirmBooking()
  if (response) {
    lastResponse.value = response
    isFinished.value = true
    // Guardamos para persistencia F5
    sessionStorage.setItem('res_finished', 'true')
    sessionStorage.setItem('res_data', JSON.stringify(response))
  }
}

// Dentro del script de ReservationView.vue

const resetStepper = () => {
  // 1. Limpiamos el rastro en el navegador
  sessionStorage.removeItem('res_finished')
  sessionStorage.removeItem('res_data')
  sessionStorage.removeItem('last_reservation') // Por si acaso

  // 2. Cambiamos el estado visual
  isFinished.value = false
  lastResponse.value = null
  activeStep.value = 1

  // 3. ¡IMPORTANTE! Limpiar el formulario del composable
  // Si tu composable no tiene un reset, puedes forzarlo así:
  form.value = {
    guests: 2,
    date: null,
    time: null,
    customer: { name: '', phone: '', note: '' }
  }
}

onMounted(() => {
  const wasFinished = sessionStorage.getItem('res_finished')
  const savedData = sessionStorage.getItem('res_data')
  if(wasFinished === 'true' && savedData){
    lastResponse.value = JSON.parse(savedData)
    isFinished.value = true
  }
})
const goBackToHome = () =>{
  router.push('/')
}
</script>


<style scoped>
/* PÍLDORAS DEL STEPPER */

/* TEXTOS Y BOTONES */
.section-title {
  @apply text-stone-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-10 text-center;
}

.btn-next {
  @apply bg-[#1e293b] text-white px-6 py-3 rounded-full font-bold text-[10px] uppercase tracking-[0.15em] flex items-center transition-all hover:bg-[#0F172A] disabled:opacity-30 disabled:cursor-not-allowed;
}

.btn-confirm {
  @apply bg-[#C27B2E] text-white px-6 py-3 rounded-full font-bold text-[10px] uppercase tracking-[0.15em] hover:bg-[#B06F29] shadow-lg transition-all;
}

.back-link {
  @apply text-[#64748b] text-[10px] font-medium tracking-wider hover:text-[#1e293b] transition-colors;
}

.font-serif {
  font-family: 'Georgia', 'Times New Roman', serif;
}

.animate-content {
  animation: slideIn 0.4s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

:deep(.p-steppanels) {
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
}
</style>
