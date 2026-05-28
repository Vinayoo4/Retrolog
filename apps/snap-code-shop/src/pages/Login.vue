<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="p-8 bg-white shadow-md rounded-lg max-w-sm w-full">
      <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Username</label>
          <input v-model="username" type="text" class="w-full border p-2 rounded" required />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Password</label>
          <input v-model="password" type="password" class="w-full border p-2 rounded" required />
        </div>
        <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
        <button type="submit" class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50" :disabled="isSubmitting">{{ isSubmitting ? "Please wait..." : "Login" }}</button>
        <button type="button" @click="handleRegister" class="w-full mt-2 text-blue-600 hover:underline text-sm text-center block">Register instead</button>
      </form>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
const router = useRouter();
const authStore = useAuthStore();
const username = ref('');
const password = ref('');
const error = ref('');
const isSubmitting = ref(false);
const loginApi = async (url: string) => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.value, password: password.value })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  } catch (err: any) {
    error.value = err.message;
    throw err;
  }
};
const handleLogin = async () => {
  isSubmitting.value = true;
  error.value = '';
  try {
    const data = await loginApi('login');
    authStore.setAuth(data.token, data.user);
    isSubmitting.value = false;
    router.push('/');
  } catch (err) {
    isSubmitting.value = false;
  }
};
const handleRegister = async () => {
  error.value = '';
  try {
    await loginApi('register');
    await handleLogin();
  } catch (err) {}
};
</script>
