import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('auth_token'));
  const user = ref<any>(JSON.parse(localStorage.getItem('user_data') || 'null'));

  const setAuth = (newToken: string, userData: any) => {
    token.value = newToken;
    user.value = userData;
    localStorage.setItem('auth_token', newToken);
    localStorage.setItem('user_data', JSON.stringify(userData));
  };

  const logout = () => {
    token.value = null;
    user.value = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
  };

  return { token, user, setAuth, logout };
});
