<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold text-gray-800">Twittable Snippets</h1>
        <nav class="flex space-x-4 items-center">
          <router-link to="/" class="text-blue-600 hover:underline">Draft</router-link>
          <router-link to="/history" class="text-blue-600 hover:underline">History</router-link>
          <button @click="logout" class="text-red-600 hover:underline text-sm ml-4">Logout</button>
        </nav>
      </div>
    </header>
    <main class="flex-grow max-w-4xl mx-auto w-full p-4">
      <slot />
    </main>
  </div>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
const router = useRouter();
const authStore = useAuthStore();
const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>
