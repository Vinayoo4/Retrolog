import { ref, onMounted, onUnmounted } from 'vue';
import { get, set } from 'idb-keyval';
import { useAuthStore } from '../stores/auth';

const STORE_KEY = 'snap_code_drafts';

export function useOfflineDrafts() {
  const drafts = ref<any[]>([]);
  const isSyncing = ref(false);

  const loadDrafts = async () => {
    const data = await get(STORE_KEY);
    if (data) {
      drafts.value = data;
    }
  };

  const saveDraft = async (draft: any) => {
    const index = drafts.value.findIndex(d => d.id === draft.id);
    if (index > -1) {
      drafts.value[index] = draft;
    } else {
      drafts.value.push(draft);
    }
    await set(STORE_KEY, JSON.parse(JSON.stringify(drafts.value)));
  };

  const removeDraft = async (id: string) => {
    drafts.value = drafts.value.filter(d => d.id !== id);
    await set(STORE_KEY, JSON.parse(JSON.stringify(drafts.value)));
  };

  const syncDrafts = async () => {
    if (isSyncing.value || drafts.value.length === 0 || !navigator.onLine) return;

    const authStore = useAuthStore();
    if (!authStore.token) return;

    isSyncing.value = true;
    try {
      const pendingDrafts = [...drafts.value];
      for (const draft of pendingDrafts) {
        try {
          const tags = Array.isArray(draft.tags) ? draft.tags : draft.tags.split(',').map((t: string) => t.trim()).filter((t: string) => t);
          await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/snap/snippets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authStore.token}` },
            body: JSON.stringify({ title: draft.title, rawCode: draft.rawCode, language: draft.language, tags })
          });
          await removeDraft(draft.id);
        } catch (e) {
          console.warn('Failed to sync draft', draft.id, e);
        }
      }
    } finally {
      isSyncing.value = false;
    }
  };

  onMounted(() => {
    loadDrafts();
    window.addEventListener('online', syncDrafts);
  });

  onUnmounted(() => {
    window.removeEventListener('online', syncDrafts);
  });

  return { drafts, saveDraft, removeDraft, loadDrafts, syncDrafts, isSyncing };
}
