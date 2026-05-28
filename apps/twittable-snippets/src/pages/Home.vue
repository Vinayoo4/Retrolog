<template>
  <AppLayout>
    <div class="bg-white p-6 rounded shadow-md">
      <h2 class="text-2xl mb-4 font-semibold">New Thread</h2>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Explanation (Step 1)</label>
          <textarea v-model="explanation" rows="3" class="w-full border p-2 rounded" placeholder="Here's a neat trick in Vue 3..."></textarea>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Code Snippet (Step 2)</label>
          <textarea v-model="rawCode" rows="8" class="w-full border p-2 rounded font-mono" placeholder="const app = createApp(App);"></textarea>
        </div>
        <div v-if="errorMsg" class="text-red-500 text-sm mb-2">{{ errorMsg }}</div>
        <div class="flex space-x-4">
          <button @click="saveThread" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50" :disabled="isSaving">{{ isSaving ? "Saving..." : "Generate & Save" }}</button>
          <button @click="saveAsDraft" class="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">Save Local Draft</button>
        </div>
      </div>
    </div>
    <div class="mt-8" v-if="drafts.length > 0">
      <div class="flex items-center justify-between mb-4"><h3 class="text-lg font-semibold">Offline Drafts</h3> <button v-if="drafts.length > 0" @click="syncDrafts" class="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200 disabled:opacity-50" :disabled="isSyncing">{{ isSyncing ? "Syncing..." : "Sync All" }}</button></div>
      <div class="space-y-4">
        <div v-for="draft in drafts" :key="draft.id" class="p-4 border rounded bg-yellow-50 flex justify-between items-center">
          <div class="truncate w-3/4"><span class="font-bold">Draft:</span> {{ draft.explanation }}</div>
          <div class="space-x-2">
             <button @click="loadDraft(draft)" class="text-blue-600 hover:underline text-sm">Load</button>
             <button @click="removeDraft(draft.id)" class="text-red-600 hover:underline text-sm">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppLayout from '../components/layout/AppLayout.vue';
import { useAuthStore } from '../stores/auth';
import { useOfflineDrafts } from '../composables/useOfflineDrafts';
const explanation = ref('');
const isSaving = ref(false);
const errorMsg = ref('');
const rawCode = ref('');
const router = useRouter();
const authStore = useAuthStore();
const { drafts, saveDraft, removeDraft, syncDrafts, isSyncing } = useOfflineDrafts();
const saveThread = async () => {
  errorMsg.value = "";
  isSaving.value = true;
  if (!rawCode.value || !explanation.value) return;
  try {
    await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/twittable/threads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authStore.token}` },
      body: JSON.stringify({ rawCode: rawCode.value, explanation: explanation.value })
    });
    isSaving.value = false;
    router.push('/history');
  } catch (err) {
    isSaving.value = false;
    errorMsg.value = 'Failed to save. Try saving as a local draft.';
  }
};
const saveAsDraft = async () => {
  if (!rawCode.value || !explanation.value) return;
  const draft = { id: Date.now().toString(), explanation: explanation.value, rawCode: rawCode.value };
  await saveDraft(draft);
  alert('Draft saved locally!');
};
const loadDraft = (draft: any) => {
  explanation.value = draft.explanation; rawCode.value = draft.rawCode;
};
</script>
