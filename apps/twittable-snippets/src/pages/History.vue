<template>
  <AppLayout>
    <h2 class="text-2xl mb-6 font-semibold">My Threads</h2>
    <div class="space-y-6">
      <div v-for="thread in threads" :key="thread.id" class="bg-white p-4 rounded shadow border border-gray-200">
        <div class="bg-gray-50 p-4 rounded text-sm whitespace-pre-wrap font-sans mb-3 border border-gray-200">{{ thread.generatedContent }}</div>
        <button @click="copyToClipboard(thread.generatedContent)" class="bg-gray-800 text-white px-3 py-1 text-sm rounded hover:bg-gray-700">Copy to Clipboard</button>
      </div>
    </div>
    <div v-if="threads.length === 0" class="text-gray-500 text-center py-12">No threads found. Create one!</div>
  </AppLayout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AppLayout from '../components/layout/AppLayout.vue';
import { useAuthStore } from '../stores/auth';
const threads = ref<any[]>([]);
const authStore = useAuthStore();
const loadThreads = async () => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/twittable/threads`, { headers: { 'Authorization': `Bearer ${authStore.token}` } });
    threads.value = await res.json();
  } catch (err) {}
};
const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  } catch (err) {
    alert('Failed to copy');
  }
};
onMounted(() => loadThreads());
</script>
