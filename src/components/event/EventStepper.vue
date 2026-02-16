<template>
  <div class="w-full flex flex-col h-full overflow-hidden">
    <Transition
      mode="out-in"
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="!isFinished" key="stepper-form" class="flex flex-col h-full">
        <header class="mb-4 shrink-0">
          <div class="flex justify-between items-end mb-3 px-1">
            <h2
              class="font-sans text-[11px] font-extrabold text-stone-900 uppercase tracking-ultra-wide"
            >
              {{ stepTitle }}
            </h2>
            <span class="font-serif italic text-lg text-primary">
              {{ activeStep }}
              <span class="text-stone-600 text-[11px] font-sans not-italic ml-1">/ 4</span>
            </span>
          </div>
          <div class="h-[2px] w-full bg-stone-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-primary transition-all duration-1000 ease-in-out"
              :style="{ width: progressPercentage + '%' }"
            ></div>
          </div>
        </header>

        <div class="flex-grow py-2 md:py-4">
          <div v-if="activeStep === 1" class="animate-in fade-in duration-700">
            <div class="border-b border-stone-200/60 pb-1">
              <DateStepper v-model="form.date" />
            </div>
            <div
              class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200/60 items-center"
            >
              <div class="py-6 md:pr-8">
                <TimeRangePicker
                  :key="form.date"
                  v-model:startTime="form.startTime"
                  v-model:endTime="form.endTime"
                  :selected-date="form.date || ''"
                />
              </div>
              <div class="pt-6">
                <GuestStepper v-model="form.guests" />
              </div>
            </div>
          </div>

          <div v-if="activeStep === 2" class="animate-in fade-in slide-in-from-right-4">
            <EventTypeSelector v-model="form.eventType" :items="eventType" @update:model-value="autoNext(3)" />
          </div>

          <div v-if="activeStep === 3" class="py-4 animate-in fade-in slide-in-from-right-4">
            <EquipmentGrid
              v-model:selectedScreen="form.selectedScreen"
              v-model:equipmentQuantities="form.equipmentQuantities"
              :api-items="equipamentItem"
            />
          </div>

          <div v-if="activeStep === 4" class="py-4 animate-in fade-in slide-in-from-right-4">
            <ContactStep
              v-model:name="form.name"
              v-model:phone="form.phone"
              v-model:note="form.note"
            />
          </div>
        </div>

        <footer class="mt-auto pt-6 border-t border-stone-100 flex justify-between items-center shrink-0 bg-white/80 backdrop-blur-sm">
  <div class="min-w-[100px]">
     <button v-if="activeStep === 1" @click="goBackToHome" class="back-link group">
      <Icon icon="lucide:chevron-left" class="w-4 h-4 transition-transform group-hover:rotate-90" />
      Volver
    </button>
    <button v-if="activeStep > 1 && !isSubmitting" @click="activeStep--" class="back-link">
      <Icon icon="lucide:chevron-left" class="w-4 h-4" />
      Volver
    </button>
  </div>

  <div class="flex justify-end">
    <button
      v-if="activeStep !== 2"
      @click="handleStepAction"
      :disabled="!isStepValid || isSubmitting"
      :class="[
        activeStep === 4 ? 'btn-confirm flex items-center justify-center gap-2' : 'btn-next min-w-[160px]',
      ]"
    >
      <template v-if="isSubmitting">
        <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
        <span>Procesando...</span>
      </template>
      <template v-else>
        {{ activeStep === 4 ? 'Cotizar ahora' : 'Siguiente' }}
        <Icon v-if="activeStep < 4" icon="lucide:arrow-right" class="w-4 h-4 ml-2" />
      </template>
    </button>
  </div>
</footer>
      </div>

      <EventoCotizacionView v-else key="success-view" :name="form.name" :event-data="lastEventResponse" @reset="resetStepper"  />
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import DateStepper from '../booking/DateStepper.vue'
import TimeRangePicker from '../ui/TimeRangePicker.vue'
import EventTypeSelector from '../ui/Events/EventTypeSelector.vue'
import EquipmentGrid from './EquipmentGrid.vue'
import ContactStep from './ContactStep.vue'
import GuestStepper from '../booking/GuestStepper.vue'
import EventoCotizacionView from '../layout/EventoCotizacionView.vue'
import { Icon } from '@iconify/vue'

//servicios
import { EventServices } from '@/services/Events/eventService'

import { useEventStepper } from '@/composables/Events/useEventStepper'
import type { EventBookingResponse } from '@/types/Events/Event-Create'

import { toast } from 'vue-sonner'
import { useRouter } from 'vue-router'

const {
  form,
  activeStep,
  isSubmitting,
  isFinished,
  isStepValid,
  eventType,
  equipamentItem,
  handleConfirm,
  loadPersistedData,
  persistData,
  resetStepper,
} = useEventStepper()

const router = useRouter()
const lastEventResponse = ref<EventBookingResponse | null>(null)
// NUEVO: Cálculo del porcentaje de progreso
const progressPercentage = computed(() => {
  return Math.round((activeStep.value / 4) * 100)
})

const stepTitle = computed(() => {
  const titles = ['', 'Logística', 'Tipo de Evento', 'Equipamiento', 'Datos Personales']
  return titles[activeStep.value]
})

//cargar datos de evento
onMounted(async () => {
  loadPersistedData()

  persistData()
  try {
    const [types, equipament] = await Promise.all([
      EventServices.getEventTypes(),
      EventServices.getEquipmentCheck(),
    ])
    eventType.value = types
    equipamentItem.value = equipament
  } catch (error) {
    console.error('Error cargando datos', error)
  }
})
const autoNext = (step: number)=> {
  setTimeout(()=> {
    activeStep.value = step
  }, 600)
}
const onConfirmClick = async () => { // Agrega este log
  const response = await handleConfirm()

  if (response) {
    lastEventResponse.value = response as EventBookingResponse
    // Aquí isFinished ya debería ser true por el composable
  } else {
    console.error("Error: handleConfirm devolvió null");
    toast.error("No se pudo guardar la cotización. Revisa tu conexión.");
  }
}

const handleStepAction = async () => {
  if (activeStep.value < 4) {
    activeStep.value++
  } else {
    // Estamos en el último paso, disparamos el guardado
    await onConfirmClick()
  }
}
const goBackToHome = () => {
  router.push('/')
}
</script>
