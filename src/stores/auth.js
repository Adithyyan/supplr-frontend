import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '@/utils/api';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('supplr_user') || 'null'));
  const token = ref(localStorage.getItem('supplr_token') || null);
  const loading = ref(false);
  const error = ref(null);

  const isAuthenticated = computed(() => !!token.value && !!user.value);
  const userRole = computed(() => user.value?.role || null);
  const dashboardPath = computed(() => {
    if (!user.value) return '/login';
    const paths = {
      restaurant: '/restaurant/dashboard',
      supplier: '/supplier/dashboard',
      admin: '/admin/dashboard',
    };
    return paths[user.value.role] || '/login';
  });

  const setAuth = (userData, tokenValue) => {
    user.value = userData;
    token.value = tokenValue;
    localStorage.setItem('supplr_user', JSON.stringify(userData));
    localStorage.setItem('supplr_token', tokenValue);
    api.defaults.headers.common.Authorization = `Bearer ${tokenValue}`;
  };

  const clearAuth = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem('supplr_user');
    localStorage.removeItem('supplr_token');
    delete api.defaults.headers.common.Authorization;
  };

  const login = async (credentials) => {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await api.post('/auth/login', credentials);
      setAuth(data.user, data.token);
      return { success: true };
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed';
      return { success: false, message: error.value };
    } finally {
      loading.value = false;
    }
  };

  const register = async (userData) => {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await api.post('/auth/register', userData);
      setAuth(data.user, data.token);
      return { success: true };
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed';
      return { success: false, message: error.value };
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    clearAuth();
  };

  // Initialize API auth header on store load
  if (token.value) {
    api.defaults.headers.common.Authorization = `Bearer ${token.value}`;
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    userRole,
    dashboardPath,
    login,
    register,
    logout,
  };
});
