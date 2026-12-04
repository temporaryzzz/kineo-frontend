//IMPORTS
import axios from 'axios';
import { queryClient } from '@/data/shared/queryClient';

//TYPES
import type { AxiosInstance, AxiosError } from 'axios';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  withXSRFToken: (config) =>
    ['post', 'put', 'patch', 'delete', 'options'].includes(
      (config.method ?? '').toLowerCase(),
    ),
});

let isRedirectingToLogin = false;

function redirectToLogin() {
  if (isRedirectingToLogin) {
    return;
  }

  isRedirectingToLogin = true;
  queryClient.clear();
  window.location.assign('/sign-in');
}

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const isLoginRequest = error.config?.url === '/auth/sign-in';

    if (error.response?.status === 401 && !isLoginRequest) {
      redirectToLogin();
    }

    if (error.response?.status === 500) {
      console.error('Server error:', error.message);
    }

    return Promise.reject(error);
  },
);

export { axiosInstance };
