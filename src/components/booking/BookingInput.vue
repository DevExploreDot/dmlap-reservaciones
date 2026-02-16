<template>
  <div class="w-full space-y-2 group">
    <label
      :for="inputId"
      class="block text-[10px] uppercase tracking-[0.25em] font-black transition-colors duration-300 px-1"
      :class="isFocused ? 'text-primary' : 'text-stone-600'"
    >
      {{ label }}
      <span v-if="required" class="text-primary ml-1"></span>
    </label>

    <div class="relative">
      <component
        :is="type === 'textarea' ? 'textarea' : 'input'"
        :id="inputId"
        :type="type !== 'textarea' ? type : undefined"
        :value="modelValue"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        v-bind="$attrs"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-invalid="!!error"
        :maxlength="maxCharacters"
        :class="[
          'w-full transition-all duration-500 ease-out border',
          'text-stone-800 placeholder:text-stone-300 placeholder:italic',
          'text-sm font-medium tracking-wide outline-none ring-0',
          'disabled:opacity-50 disabled:cursor-not-allowed',

          // Geometría: Bordes redondeados 2xl para armonizar con el Stepper
          type === 'textarea'
            ? 'min-h-[120px] max-h-[180px] px-5 py-4 rounded-2xl resize-none leading-relaxed'
            : 'h-[44px] px-5 rounded-xl',

          // ESTADOS: Focus con tu color de marca y Error
          error
            ? 'border-red-300 bg-red-50/30'
            : isFocused
              ? 'border-primary bg-white shadow-lg shadow-primary/10'
              : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/30',
        ]"
      />
    </div>

    <div class="px-1">
      <transition name="fade-slide" mode="out-in">
        <p v-if="error" class="text-[9px] text-red-600 font-bold uppercase tracking-widest flex items-center gap-1.5">
          {{ error }}
        </p>

        <p v-else-if="helperText" class="text-[9px] text-stone-500 font-medium">
          {{ helperText }}
        </p>

        <div v-else-if="type !== 'tel' && maxCharacters && modelValue"
          class="text-[9px] text-stone-600 text-right uppercase tracking-tighter font-medium">
          <span :class="remainingChars <= 3 ? 'text-primary font-bold' : ''">
            {{ remainingChars }}
          </span> / {{ maxCharacters }}
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  modelValue: string | number;
  label: string;
  placeholder?: string;
  type?: 'text' | 'textarea' | 'tel' | 'email' | 'password';
  required?: boolean;
  error?: string;
  helperText?: string;
  onlyNumbers?: boolean;
  maxCharacters?: number;
  disabled?: boolean;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false,
  disabled: false,
  loading: false,
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur', 'valid'])

const isFocused = ref(false)
const inputId = `ui-field-${Math.random().toString(36).slice(2, 9)}`

const remainingChars = computed(() => {
  if (!props.maxCharacters) return 0
  const val = props.modelValue?.toString() || ''
  return Math.max(0, props.maxCharacters - val.length)
})

const isValid = computed(() => {
  const val = props.modelValue?.toString() || ''
  if (!val.trim()) return false
  if (props.onlyNumbers || props.type === 'tel') return val.replace(/\D/g, '').length >= 8
  if (props.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  return val.length >= (props.required ? 3 : 1)
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value = target.value
  if (props.onlyNumbers || props.type === 'tel') value = value.replace(/\D/g, '')
  if (props.maxCharacters) value = value.slice(0, props.maxCharacters)
  emit('update:modelValue', value)
  emit('valid', isValid.value)
}

const handleFocus = (e: FocusEvent) => { isFocused.value = true; emit('focus', e); }
const handleBlur = (e: FocusEvent) => { isFocused.value = false; emit('blur', e); }
</script>

<style scoped>
/* Animaciones */
.scale-fade-enter-active, .scale-fade-leave-active {
  transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
.scale-fade-enter-from, .scale-fade-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

.fade-slide-enter-active {
  transition: all 0.4s ease-out;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(-5px);
}

/* Limpieza de Autofill */
input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0px 1000px white inset !important;
  -webkit-text-fill-color: #1c1917 !important;
}
</style>
