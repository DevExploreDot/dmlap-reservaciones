<template>
  <div class="min-h-screen bg-[#F9F8F6] font-sans antialiased flex flex-col items-center p-4 py-8">
    <LoadingOverlay :active="isSubmitting"
      message="Estamos asegurando tu mesa en el Buffet... Por favor, espera un momento." />
    <div class="absolute inset-0 z-0">
      <div class="h-full w-full bg-cover bg-center animate-ken-burns"
        :style="{ backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop')` }">
      </div>
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
    </div>
    <div
      class="w-full max-w-3xl bg-white backdrop-blur rounded-2xl shadow-[0_10px_30px_rgba(194,123,46,0.08)] overflow-hidden flex flex-col border border-[#E5E1DA]">

      <header class="pt-8 pb-4 flex flex-col text-center shrink-0">
        <div class="w-full max-w-[280px] md:max-w-[320px] px-6 mx-auto">
          <img src="@/assets/img/logo.png" alt="Logo" class="w-full h-auto object-contain mix-blend-multiply" />
        </div>
        <div class="mt-4">
          <h2 class="text-primary text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
            Buffet Branch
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
          <div v-if="!isFinished" key="form-view">
            <Stepper v-model:value="activeStep">

              <StepList
                class="relative flex flex-wrap justify-between items-center gap-2 mb-8 bg-white border-[#E5E1DA] rounded-2xl p-3">
                <Step :value="1" asChild>
                  <button @click="activeStep = 1" :class="[
                    'h-9 px-4 rounded-full transition-all duration-300 flex items-center justify-center',
                    activeStep === 1 ? 'bg-[#1e293b] text-white' : form.guests ? 'bg-[#c27b2e1a] text-[#1e293b]' : 'bg-transparent text-[#94a3b8]'
                  ]">
                    <div class="flex items-center gap-2 whitespace-nowrap">
                      <Icon icon="lucide:users"
                        :class="['w-3.5 h-3.5', activeStep === 1 ? 'text-white' : form.guests ? 'text-[#C27B2E]' : 'text-[#94a3b8]']" />
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 1 ? 'PERSONAS' : form.guests ? form.guests : '' }}
                      </span>
                    </div>
                  </button>
                </Step>

                <Step :value="2" asChild>
                  <button @click="form.guests > 0 ? (activeStep = 2) : null" :class="[
                    'h-9 px-4 rounded-full transition-all duration-300 flex items-center justify-center',
                    activeStep === 2 ? 'bg-[#1e293b] text-white' : form.date ? 'bg-[#c27b2e1a] text-[#1e293b]' : 'bg-transparent text-[#94a3b8]',
                    !form.guests && 'opacity-50 cursor-not-allowed'
                  ]">
                    <div class="flex items-center gap-2 whitespace-nowrap">
                      <Icon icon="lucide:calendar"
                        :class="['w-3.5 h-3.5', activeStep === 2 ? 'text-white' : form.date ? 'text-[#C27B2E]' : 'text-[#94a3b8]']" />
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 2 ? 'FECHA' : form.date ? formattedDateShort : '' }}
                      </span>
                    </div>
                  </button>
                </Step>

                <Step :value="3" asChild>
                  <button @click="form.date ? (activeStep = 3) : null" :class="[
                    'h-9 px-4 rounded-full transition-all duration-300 flex items-center justify-center',
                    activeStep === 3 ? 'bg-[#1e293b] text-white' : form.time ? 'bg-[#c27b2e1a] text-[#1e293b]' : 'bg-transparent text-[#94a3b8]',
                    !form.date && 'opacity-50 cursor-not-allowed'
                  ]">
                    <div class="flex items-center gap-2 whitespace-nowrap">
                      <Icon icon="lucide:clock"
                        :class="['w-3.5 h-3.5', activeStep === 3 ? 'text-white' : form.time ? 'text-[#C27B2E]' : 'text-[#94a3b8]']" />
                      <span class="text-[10px] font-bold tracking-[0.05em]">
                        {{ activeStep === 3 ? 'HORA' : form.time ? form.time : '' }}
                      </span>
                    </div>
                  </button>
                </Step>


                <Step :value="4" asChild>
                  <button @click="form.time ? (activeStep = 4) : null" :class="[
                    'h-9 px-4 rounded-full transition-all duration-300 flex items-center justify-center',
                    activeStep === 4 ? 'bg-[#1e293b] text-white' : form.event ? 'bg-[#c27b2e1a] text-[#1e293b]' : 'bg-transparent text-[#94a3b8]',
                    !form.time && 'opacity-50 cursor-not-allowed'
                  ]">
                    <div class="flex items-center gap-2 whitespace-nowrap">
                      <Icon icon="lucide:party-popper"
                        :class="['w-3.5 h-3.5', activeStep === 4 ? 'text-white' : form.event ? 'text-[#C27B2E]' : 'text-[#94a3b8]']" />
                      <span class="text-[10px] font-bold tracking-[0.05em] uppercase">
                        {{ activeStep === 4 ? 'EVENTO' : form.event }}
                      </span>
                    </div>
                  </button>
                </Step>

                <Step :value="5" asChild>
                  <button @click="form.event ? (activeStep = 5) : null" :class="[
                    'h-9 px-4 rounded-full transition-all duration-300 flex items-center justify-center',
                    activeStep === 5 ? 'bg-[#1e293b] text-white' : form.customer.name && form.customer.phone ? 'bg-[#F8F7F5] text-[#1e293b]' : 'bg-transparent text-[#94a3b8]',
                    !form.event && 'opacity-50 cursor-not-allowed'
                  ]">
                    <div class="flex items-center gap-2 whitespace-nowrap">
                      <Icon icon="lucide:user"
                        :class="['w-3.5 h-3.5', activeStep === 5 ? 'text-white' : form.customer.name && form.customer.phone ? 'text-[#C27B2E]' : 'text-[#94a3b8]']" />
                      <span class="text-[10px] font-bold tracking-[0.05em] uppercase">
                        {{ activeStep === 5 ? 'DATOS' : '' }}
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
                    <DateStepper v-model="(form.date as any)" @update:modelValue="autoNext(3)" inline
                      :only-saturdays="true" />
                  </StepPanel>
                  <StepPanel :value="3" class="animate-content mt-5">
                    <TimeStepper v-model="form.time" :selected-date="form.date" :min-hour="9" :max-hour="12"
                      @update:modelValue="autoNext(4)" />
                  </StepPanel>
                  <StepPanel :value="4" class="animate-content mt-5">
                    <EventTypeSelector v-model="form.event" :items="typeAcontecimiento"
                      @update:modelValue="autoNext(5)" />
                  </StepPanel>
                  <StepPanel :value="5" class="animate-content mt-5">
                    <div class="w-full max-w-2xl mx-auto px-4">
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                        <div class="col-span-1">
                          <BookingInput v-model="form.customer.name" label="Nombre Completo"
                            placeholder="Ej. Juan Pérez" required />
                        </div>
                        <div class="col-span-1">
                          <BookingInput v-model="form.customer.phone" label="Celular" placeholder="70000000" type="tel"
                            onlyNumbers required />
                        </div>
                        <div class="md:col-span-2 mt-4">
                          <BookingInput v-model="form.customer.note" label="Nota Especial (opcional)" type="textarea"
                            placeholder="¿Algún detalle adicional?" :max-characters="255" />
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
                  <Icon icon="lucide:chevron-left" class="w-4 h-4" /> Volver
                </button>
              </div>
              <div class="flex justify-end">
                <button v-if="activeStep === 1" @click="activeStep = 2" :disabled="form.guests < 1" class="btn-next">
                  Elegir Fecha
                  <Icon icon="lucide:arrow-right" class="w-4 h-4 ml-2" />
                </button>
                <button v-if="activeStep === 5" @click="handleConfirmBooking" :disabled="isSubmitting || !isStepValid"
                  class="btn-confirm min-w-[200px]">
                  <span v-if="!isSubmitting">Confirmar Brunch</span>
                  <Icon v-else icon="lucide:loader-2" class="animate-spin w-4 h-4" />
                </button>
              </div>
            </footer>
          </div>

          <BrunchSuccessView v-else key="success-view" :response="lastResponse" @reset="resetStepper" />
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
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
import EventTypeSelector from '@/components/ui/Events/EventTypeSelector.vue'
import BrunchSuccessView from '@/components/layout/BrunchSuccessView.vue'

import type { EventType } from '@/types/Events/events-type'
import { AcontecimientoService } from '@/services/Events/buffetBranchService'
import type { BrunchCreateRequest, BrunchResponse } from '@/types/Buffet/Brunch'
import { toast } from 'vue-sonner'
import { useRouter } from 'vue-router'

const activeStep = ref(1)
const isSubmitting = ref(false)
const isFinished = ref(false) // Nueva variable para controlar la vista de éxito
const router = useRouter()
const typeAcontecimiento = ref<EventType[]>([])
const lastResponse = ref<BrunchResponse | null>(null)
const form = ref<BrunchForm>({
  guests: 4,
  date: null,
  time: null,
  event: '',
  customer: {
    name: '',
    phone: '',
    note: ''
  }
})

const autoNext = (next: number) => {
  setTimeout(() => { activeStep.value = next }, 700)
}

const formattedDateShort = computed(() => {
  if (!form.value.date) return ''
  return new Date(form.value.date + 'T00:00:00')
    .toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
    .toUpperCase()
})


const isStepValid = computed(() => {
  if (activeStep.value === 1) return form.value.guests > 0;
  if (activeStep.value === 2) return !!form.value.date;
  if (activeStep.value === 3) return !!form.value.time;
  if (activeStep.value === 4) return !!form.value.event;
  if (activeStep.value === 5) return form.value.customer.name.length > 2 && form.value.customer.phone.length >= 8;
  return false;
})

const handleConfirmBooking = async () => {
  if (!isStepValid.value || isSubmitting.value) return
  isSubmitting.value = true
  try {
    const payload: BrunchCreateRequest = {
      name: form.value.customer.name,
      phone: `591${form.value.customer.phone}`,
      amount: form.value.guests,
      type: form.value.event,
      date_branch: form.value.date,
      time_branch: form.value.time?.length === 5 ? `${form.value.time}:00` : form.value.time,
      price: 50.00
    }

    const response = await AcontecimientoService.storeBrunch(payload)
    lastResponse.value = response
    sessionStorage.setItem('brunch_form_data', JSON.stringify(response))
    sessionStorage.setItem('brunch_finished', 'true')
    isFinished.value = true // Cambiamos a la vista de éxito
  } catch (error) {
    console.error("Error al confirmar:", error)
    toast.error("No se pudo guardar la reserva de Buffet Branch. Revisa tu conexión.");
  } finally {
    isSubmitting.value = false
  }
}

const resetStepper = () => {
  // Limpiamos el storage
  sessionStorage.removeItem('brunch_finished')
  sessionStorage.removeItem('brunch_form_data')
  isFinished.value = false
  activeStep.value = 1
  form.value = {
    guests: 4,
    date: null,
    time: null,
    event: '',
    customer: { name: '', phone: '', note: '' }
  }
}

interface BrunchForm {
  guests: number;
  date: string | null;
  time: string | null;
  event: string;
  customer: {
    name: string;
    phone: string;
    note: string;
  }
}

onMounted(async () => {
  const wasFinished = sessionStorage.getItem('brunch_finished')
  const saveRes = sessionStorage.getItem('brunch_res_data')
  if (wasFinished === 'true' && saveRes) {
    try {
      form.value = JSON.parse(saveRes)
      isFinished.value = true
    } catch (e) {
      console.error("Error parseando datos guardados", e)
    }
  }
  try {
    typeAcontecimiento.value = await AcontecimientoService.getTypeAcontecimiento()
  } catch (error) {
    console.error("error cargadno datos ", error)
  }
})

const goBackToHome = () => {
  router.push('/')
}
</script>

<style scoped>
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
</style>
