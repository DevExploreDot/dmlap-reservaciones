<template>
  <div class="w-full max-w-md mx-auto animate-in fade-in duration-700">
    <header class="text-center mb-8">
      <p class="text-[10px] text-stone-400 font-bold uppercase tracking-[0.4em]">
        Seleccione el horario
      </p>
    </header>

    <div class="grid grid-cols-6 sm:grid-cols-6 lg:grid-cols-8 gap-y-4 gap-x-3 place-items-center px-2">
      <button
        v-for="hora in timeSlots"
        :key="hora"
        type="button"
        @click="selectTime(hora)"
        :disabled="isPastTime(hora)"
        :class="[
          /* CAMBIO AQUÍ: w-12 h-12 (48px) o w-14 h-14 (56px) para controlar el tamaño */
          'w-12 h-12 rounded-full border flex items-center justify-center text-[10px] font-black transition-all duration-300',
         // ESTADO: Seleccionado
          modelValue === hora
            ? 'bg-primary border-primary text-white shadow-lg scale-110 z-10'
            : '',

          // ESTADO: Disponible (No pasado y no seleccionado)
          (!isPastTime(hora) && modelValue !== hora)
            ? 'bg-white border-stone-200 text-stone-500 hover:bg-primary hover:text-white hover:border-primary hover:scale-110'
            : '',

          // ESTADO: Pasado/Deshabilitado (Gris más fuerte)
          isPastTime(hora)
            ? 'bg-stone-200 border-stone-200 text-stone-400 cursor-not-allowed opacity-100 grayscale'
            : ''
        ]"
      >
        {{ hora }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  modelValue: string | null;
  selectedDate: string | null;
  minHour: number; // Asegúrate que no tenga 's' al final
  maxHour: number;
}

const props = withDefaults(defineProps<Props>(),{
  minHour:9,
  maxHour: 23
});
const emit = defineEmits(['update:modelValue']);

// Lista de horas desde las 09:00 hasta las 23:00
const allTimeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
  '21:00', '21:30', '22:00', '22:30', '23:00'
];

const timeSlots = computed(() => {
  // Filtramos el array base
  return allTimeSlots.filter((slot) => {
    // Si no hay slot, lo descartamos de inmediato
    if (slot == null) return false;

    // Extraemos la hora de forma ultra-segura
    // Usamos String(slot) para garantizar el tipo a nivel de ejecución y compilación
    const timeString: string = String(slot);
    const hourPart = timeString.split(':')[0];

    if (!hourPart) return false;

    const hour = parseInt(hourPart, 10);

    // Comparamos con las props
    return hour >= props.minHour && hour <= props.maxHour;
  });
});

const isPastTime = (slot: string): boolean => {
  if (!props.selectedDate) return false;

  const now = new Date();

  // Convertimos props.selectedDate (YYYY-MM-DD) a objeto Date local
  const [year =0, month = 0, day = 0] = props.selectedDate.split('-').map(Number);
  const dateSelected = new Date(year, month - 1, day);

  // Resetear horas para comparar solo fechas
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // 1. Si la fecha seleccionada es ANTES de hoy (por seguridad)
  if (dateSelected < today) return true;

  // 2. Si la fecha seleccionada es DESPUÉS de hoy, todo disponible
  if (dateSelected > today) return false;

  // 3. Si ES HOY, comparamos horas
  const [slotH = 0, slotM = 0] = slot.split(':').map(Number);
  const currentH = now.getHours();
  const currentM = now.getMinutes();

  if (slotH < currentH) return true;
  if (slotH === currentH && slotM <= currentM) return true;

  return false;
};

const selectTime = (hora: string) => {
  if (!isPastTime(hora)) emit('update:modelValue', hora);
};
</script>
