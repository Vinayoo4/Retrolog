<template>
  <div v-if="needRefresh" class="fixed bottom-0 right-0 m-4 p-4 bg-white border shadow-lg rounded">
    <div class="mb-2 text-sm">New content available, click on reload button to update.</div>
    <div class="flex space-x-2">
      <button @click="updateServiceWorker()" class="px-3 py-1 bg-blue-600 text-white rounded text-sm">Reload</button>
      <button @click="close" class="px-3 py-1 bg-gray-200 rounded text-sm">Close</button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useRegisterSW } from 'virtual:pwa-register/vue'
const { needRefresh, updateServiceWorker } = useRegisterSW()
const close = () => { needRefresh.value = false }
</script>
