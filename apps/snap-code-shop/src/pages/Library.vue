<template>
  <AppLayout>
    <h2 class="text-2xl mb-6 font-semibold">My Library</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-for="snippet in snippets" :key="snippet.id" class="bg-white p-4 rounded shadow border border-gray-200">
        <h3 class="font-bold text-lg mb-2">{{ snippet.title }}</h3>
        <div class="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto whitespace-pre-wrap">{{ snippet.cleanedCode }}</div>
        <div class="mt-3 flex space-x-2 text-xs">
          <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded">{{ snippet.language }}</span>
          <span v-for="tag in snippet.tags" :key="tag" class="bg-gray-100 text-gray-800 px-2 py-1 rounded">{{ tag }}</span>
        </div>
      </div>
    </div>
    <div v-if="snippets.length === 0" class="text-gray-500 text-center py-12">No snippets found. Create one!</div>
  </AppLayout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AppLayout from '../components/layout/AppLayout.vue';
import { useAuthStore } from '../stores/auth';
const snippets = ref<any[]>([]);
const authStore = useAuthStore();
const loadSnippets = async () => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/snap/snippets`, { headers: { 'Authorization': `Bearer ${authStore.token}` } });
    snippets.value = await res.json();
  } catch (err) {}
};
onMounted(() => loadSnippets());
</script>
