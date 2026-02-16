<template>
  <div class="space-y-10">
    <div class="space-y-5">
      <div class="px-1 flex justify-between items-end border-l-2 border-primary pl-4">
        <div>
          <h3 class="text-[11px] font-black text-stone-900 uppercase tracking-[0.2em]">
            Pantallas LED
          </h3>
          <p class="text-[9px] text-stone-400 uppercase font-bold mt-0.5">Máximo 12 pantallas</p>

          <div v-if="totalModule >= 8" class="mt-2 flex items-center gap-1.5 animate-pulse">
            <Icon
              :icon="totalModule === 12 ? 'lucide:alert-octagon' : 'lucide:info'"
              :class="['w-3 h-3', totalModule === 12 ? 'text-red-500' : 'text-amber-500']"
            />
            <!-- CAMBIADO: Lenguaje más claro -->
            <span
              :class="[
                'text-[8px] font-bold uppercase tracking-wide',
                totalModule === 12 ? 'text-red-600' : 'text-amber-700',
              ]"
            >
              {{
                totalModule === 12
                  ? 'Límite alcanzado'
                  : `Quedan ${12 - totalModule} panel${12 - totalModule !== 1 ? 'es' : ''}`
              }}
            </span>
          </div>
        </div>
        <div class="text-right">
          <span class="text-lg font-serif italic font-black text-stone-900">
            {{ totalModule }}<span class="text-stone-300 not-italic mx-1">/</span>12
          </span>
          <span v-if="totalModule > 0" class="text-[6px] text-stone-500 font-semibold mt-0.5 block">
            {{ 12 - totalModule }} restante{{ 12 - totalModule !== 1 ? 's' : '' }}
          </span>
        </div>
      </div>

      <div class="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-3">
        <div
          v-for="size in screenSizes"
          :key="size.id"
          @click="canSelectScreen(size) ? toggleScreenSelection(size) : null"
          :class="[
            'p-3 sm:p-4 rounded-[1.5rem] border-2 transition-all duration-500 relative flex flex-col items-center justify-center min-h-[140px] sm:min-h-[150px]',
            // CASO 1: Está seleccionada
            getScreenQty(size.id) > 0
              ? 'border-primary bg-white shadow-xl shadow-primary/5 cursor-pointer'
              : // CASO 2: No seleccionada y NO CABE (Bloqueada)
                !canSelectScreen(size)
                ? 'border-stone-200 bg-stone-100/30 text-stone-300 opacity-50 cursor-not-allowed'
                : // CASO 3: Disponible para seleccionar
                  'border-stone-100 bg-stone-50/50 text-stone-400 hover:border-stone-200 cursor-pointer',
          ]"
        >
          <!-- CAMBIADO: Candado con texto -->
          <div
            v-if="!canSelectScreen(size) && getScreenQty(size.id) === 0"
            class="absolute top-3 right-3"
          >
            <div class="flex flex-col items-center">
              <Icon icon="lucide:lock" class="w-3 h-3 text-stone-400" />
              <span class="text-[6px] text-stone-400 font-bold mt-0.5">NO</span>
            </div>
          </div>

          <Icon
            icon="lucide:monitor"
            :class="[
              'text-2xl sm:text-xl mb-2 transition-colors duration-500',
              getScreenQty(size.id) > 0 ? 'text-primary' : 'text-stone-300',
            ]"
          />

          <span
            :class="[
              'text-[11px] sm:text-[10px] font-black uppercase tracking-widest block text-center leading-tight',
              getScreenQty(size.id) > 0 ? 'text-stone-900' : 'text-stone-400',
            ]"
          >
            {{ size.name }}
          </span>

          <div
            v-if="getScreenQty(size.id) > 0"
            class="flex items-center gap-2 sm:gap-2 mt-4"
            @click.stop
          >
            <button
              @click="updateScreenQty(size, -1)"
              :disabled="getScreenQty(size.id) <= 1"
              class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-400 transition-all hover:border-primary hover:text-primary active:scale-90 disabled:opacity-20 shadow-sm shrink-0"
            >
              <Icon icon="lucide:minus" />
            </button>

            <span
              class="text-sm sm:text-base font-serif italic font-black text-stone-900 min-w-[16px] text-center select-none"
            >
              {{ getScreenQty(size.id) }}
            </span>

            <button
              @click="updateScreenQty(size, 1)"
              :disabled="totalModule + size.consumo > 12"
              class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-stone-900 text-white flex items-center justify-center transition-all shadow-md hover:bg-primary active:scale-90 disabled:bg-stone-200 shrink-0"
            >
              <Icon icon="lucide:plus" class="w-2.5 h-2.5 sm:w-3 sm:h-2.5" stroke-width="3" />
            </button>
          </div>

          <div v-else class="mt-2 text-center">
            <span
              v-if="!canSelectScreen(size)"
              class="text-[7px] block font-bold text-red-400 uppercase tracking-tighter leading-none"
            >
              Sin pantallas <br />
              <span class="opacity-60 italic">({{ size.consumo }} req.)</span>
            </span>
            <span
              v-else
              class="text-[7px] block font-bold text-stone-300 uppercase tracking-tighter"
            >
              {{ size.consumo }} pantallas
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="space-y-5">
      <div class="px-1 border-l border-stone-900 pl-4">
        <span class="text-[11px] font-black text-stone-900 uppercase tracking-[0.25em] block">
          Equipamiento Técnico
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-1">
        <div
          v-for="item in apiItems"
          :key="item.id"
          :class="[
            'group relative rounded-[1.5rem] border transition-all duration-500 flex items-center overflow-hidden min-h-[32px]',
            getQty(item.id) > 0
              ? 'border-solid border-primary bg-white shadow-sm'
              : 'border-dashed border-stone-500 bg-transparent opacity-70 hover:opacity-100 hover:border-stone-300',
          ]"
        >
          <div class="flex items-center w-full px-3 sm:px-4 py-2 gap-2">
            <div
              class="flex items-center gap-3 flex-1 min-w-0 cursor-pointer select-none"
              @click="toggleItem(item)"
            >
              <div
                :class="[
                  'w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300',
                  getQty(item.id) > 0
                    ? 'bg-[#C27B2E] border-[#C27B2E]'
                    : 'border-stone-200 group-hover:border-stone-600',
                ]"
              >
                <Icon
                  v-if="getQty(item.id) > 0"
                  icon="lucide:check"
                  class="text-white text-[10px]"
                  stroke-width="4"
                />
              </div>

              <div class="flex flex-col min-w-0">
                <span
                  :class="[
                    'text-[10px] font-bold uppercase tracking-wider truncate block',
                    getQty(item.id) > 0 ? 'text-stone-900' : 'text-stone-600',
                  ]"
                >
                  {{ item.name }}
                </span>
                <span
                  v-if="item.service_description"
                  class="text-[8px] text-stone-400 lowercase italic truncate block"
                >
                  {{ item.service_description }}
                </span>
              </div>
            </div>

            <div v-if="getQty(item.id) > 0" class="flex items-center gap-2 shrink-0 ml-auto">
              <template v-if="parseInt(item.cantidad) > 1">
                <button
                  @click.stop="changeQty(item.id, -1, item.cantidad)"
                  class="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-400 hover:text-stone-900 bg-white shadow-sm"
                >
                  <Icon icon="lucide:minus" class="text-[8px]" />
                </button>

                <span class="text-[11px] font-black text-stone-900 w-4 text-center select-none">
                  {{ getQty(item.id) }}
                </span>

                <button
                  @click.stop="changeQty(item.id, 1, item.cantidad)"
                  class="w-7 h-7 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-stone-800 transition-all shadow-md"
                >
                  <Icon icon="lucide:plus" class="text-[8px]" />
                </button>
              </template>
              <span
                v-else
                class="text-[10px] font-bold text-primary uppercase tracking-wider px-2 py-1 bg-primary/10 rounded-full"
              >
                1
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed } from 'vue'
import type { EquipamentItem, SelectedQty } from '@/types/Events/EquipamentItem'

interface ScreenSize {
  id: number
  name: string
  consumo: number
}

const props = defineProps<{
  selectedScreen: number | null
  equipmentQuantities: SelectedQty[]
  apiItems: EquipamentItem[]
}>()

const emit = defineEmits(['update:selectedScreen', 'update:equipmentQuantities'])

const screenSizes: ScreenSize[] = [
  { id: 1, name: '0.5 x 1 m', consumo: 1 },
  { id: 2, name: '1 x 1 m', consumo: 2 },
  { id: 3, name: '1 x 2 m', consumo: 4 },
  { id: 4, name: '2 x 1 m', consumo: 4 },
  { id: 5, name: '2 x 2 m', consumo: 8 },
  { id: 6, name: '3 x 2 m', consumo: 12 },
]

// 1. Cálculo de módulos basado en el nombre de la pantalla seleccionada
const totalModule = computed(() => {
  return props.equipmentQuantities.reduce((acc, curr) => {
    // Buscamos cuál de nuestros screenSizes coincide con el nombre guardado
    const size = screenSizes.find((s) => `Pantalla ${s.name}` === curr.name)
    return acc + (size ? size.consumo * curr.quantity : 0)
  }, 0)
})

const toggleScreenSelection = (size: ScreenSize) => {
  // BUSCAMOS CON EL PREFIJO
  const isSelected = props.equipmentQuantities.some((e) => e.name === `Pantalla ${size.name}`)
  if (isSelected) {
    const list = props.equipmentQuantities.filter((e) => e.name !== `Pantalla ${size.name}`)
    emit('update:equipmentQuantities', list)
  } else {
    updateScreenQty(size, 1)
  }
}

const updateScreenQty = (size: ScreenSize, delta: number) => {
  const list: SelectedQty[] = props.equipmentQuantities.map((item) => ({ ...item }))
  const fullName = `Pantalla ${size.name}` // Definimos el nombre completo una vez
  const index = list.findIndex((e) => e.name === fullName)

  if (index !== -1) {
    const item = list[index]
    if (item) {
      if (delta > 0) {
        if (totalModule.value + size.consumo <= 12) item.quantity += 1
      } else if (item.quantity > 1) {
        item.quantity -= 1
      }
      emit('update:equipmentQuantities', list)
    }
  } else if (delta > 0 && totalModule.value + size.consumo <= 12) {
    list.push({
      id: -(size.id + 9000),
      name: fullName, // "Pantalla 0.5 x 1 m" (con espacio)
      quantity: 1
    })
    emit('update:equipmentQuantities', list)
  }
}

const getScreenQty = (id: number): number => {
  const size = screenSizes.find(s => s.id === id)
  if (!size) return 0
  // Buscamos usando el mismo formato de concatenación
  return props.equipmentQuantities.find((e) => e.name === `Pantalla ${size.name}`)?.quantity || 0
}

const getQty = (id: number): number =>
  props.equipmentQuantities.find((e) => e.id === id)?.quantity || 0

const toggleItem = (item: EquipamentItem): void => {
  const list: SelectedQty[] = props.equipmentQuantities.map((i) => ({ ...i }))
  const index = list.findIndex((e) => e.id === item.id)

  if (index !== -1) {
    emit('update:equipmentQuantities', list.filter((e) => e.id !== item.id))
  } else {
    list.push({ id: item.id, quantity: 1 })
    emit('update:equipmentQuantities', list)
  }
}

const changeQty = (id: number, delta: number, MaxStr: string): void => {
  const list: SelectedQty[] = props.equipmentQuantities.map((i) => ({ ...i }))
  const index = list.findIndex((e) => e.id === id)
  const max = parseInt(MaxStr)

  if (index !== -1) {
    const item = list[index]

    // Verificación de seguridad para evitar 'possibly undefined'
    if (item) {
      const nextQty = item.quantity + delta
      if (nextQty > 0 && nextQty <= max) {
        item.quantity = nextQty
        emit('update:equipmentQuantities', list)
      } else if (nextQty <= 0) {
        emit('update:equipmentQuantities', list.filter((e) => e.id !== id))
      }
    }
  }
}

const canSelectScreen = (size: ScreenSize): boolean => {
  // Si ya está seleccionada, siempre es "seleccionable" (para poder ver los controles)
  if (getScreenQty(size.id) > 0) return true

  // Si no está seleccionada, verificamos si sumando su consumo excedemos los 12
  return totalModule.value + size.consumo <= 12
}
</script>
