<template>
  <RouterView></RouterView>
  <ToastProvider
  position="top-center"
    richColors
    :expand="true"
    :duration="3000"
    theme="light"
  ></ToastProvider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import 'vue-sonner/style.css'
import ToastProvider from './components/ui/ToastProvider.vue'
</script>
<style scoped>
/* Estilo global para que la fuente combine con Casa Çuina */
body {
  font-family: 'Inter', sans-serif; /* O la que uses en tu proyecto */
}
  @media (max-width: 640px) {
  [data-sonner-toaster] {
    --mobile-offset: 20px;
  }
}
</style>
