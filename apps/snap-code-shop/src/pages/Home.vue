<template>
  <AppLayout>
    <div class="bg-white p-6 rounded shadow-md">
      <h2 class="text-2xl mb-4 font-semibold">New Snippet</h2>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Title</label>
          <input v-model="title" type="text" class="w-full border p-2 rounded font-mono" placeholder="My cool snippet" />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Sketch / Raw Code</label>
          <textarea v-model="rawCode" rows="8" class="w-full border p-2 rounded font-mono" placeholder="const a = 1;"></textarea>
        </div>
        <div v-if="errorMsg" class="text-red-500 text-sm mb-2">{{ errorMsg }}</div>
        <div class="flex space-x-4">
           <div class="flex-1">
             <label class="block text-sm font-medium mb-1">Language</label>
             <input v-model="language" type="text" class="w-full border p-2 rounded font-mono" placeholder="javascript" />
           </div>
           <div class="flex-1">
             <label class="block text-sm font-medium mb-1">Tags (comma separated)</label>
             <input v-model="tagsInput" type="text" class="w-full border p-2 rounded font-mono" placeholder="utils, array" />
           </div>
        </div>
        <div class="flex space-x-4">
          <button @click="saveSnippet" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50" :disabled="isSaving">{{ isSaving ? "Saving..." : "Clean & Save to Cloud" }}</button>
          <button @click="saveAsDraft" class="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">Save Local Draft</button>
        </div>
      </div>
    </div>
    <div class="mt-8" v-if="drafts.length > 0">
      <div class="flex items-center justify-between mb-4"><h3 class="text-lg font-semibold">Offline Drafts</h3> <button v-if="drafts.length > 0" @click="syncDrafts" class="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200 disabled:opacity-50" :disabled="isSyncing">{{ isSyncing ? "Syncing..." : "Sync All" }}</button></div>
      <div class="space-y-4">
        <div v-for="draft in drafts" :key="draft.id" class="p-4 border rounded bg-yellow-50 flex justify-between items-center">
          <div><span class="font-bold">{{ draft.title || 'Untitled Draft' }}</span> - {{ draft.language }}</div>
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
const title = ref('');
const isSaving = ref(false);
const errorMsg = ref('');
const rawCode = ref('');
const language = ref('');
const tagsInput = ref('');
const router = useRouter();
const authStore = useAuthStore();
const { drafts, saveDraft, removeDraft, syncDrafts, isSyncing } = useOfflineDrafts();
const saveSnippet = async () => {
  errorMsg.value = "";
  isSaving.value = true;
  if (!rawCode.value) return;
  const tags = tagsInput.value.split(',').map(t => t.trim()).filter(t => t);
  try {
    await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/snap/snippets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authStore.token}` },
      body: JSON.stringify({ title: title.value, rawCode: rawCode.value, language: language.value, tags })
    });
    title.value = ''; rawCode.value = ''; language.value = ''; tagsInput.value = '';
    isSaving.value = false;
    router.push('/library');
  } catch (err) {
    isSaving.value = false;
    errorMsg.value = 'Failed to save. Try saving as a local draft.';
  }
};
const saveAsDraft = async () => {
  if (!rawCode.value) return;
  const draft = { id: Date.now().toString(), title: title.value, rawCode: rawCode.value, language: language.value, tags: tagsInput.value };
  await saveDraft(draft);
  alert('Draft saved locally!');
};
const loadDraft = (draft: any) => {
  title.value = draft.title; rawCode.value = draft.rawCode; language.value = draft.language; tagsInput.value = draft.tags;
};
</script>
