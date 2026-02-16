<template>
  <button
    :disabled="disabled || loading"
    class="relative w-full flex items-center justify-center gap-3 py-4 px-6 bg-slate-900 text-white rounded-2xl font-bold active:scale-95 transition-all disabled:opacity-70 disabled:pointer-events-none"
  >
    <div v-if="loading" class="spinner"></div>

    <span :class="{ 'opacity-80': loading }">
      {{ loading ? 'Confirmando...' : label }}
    </span>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  loading?: boolean
  disabled?: boolean
}>()
</script>

<style scoped>
.spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #ffffff;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
