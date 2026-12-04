import { axiosInstance } from '@/data/shared/http';
import type { User } from './UserModel';

//TODO: Promise<User>?
export async function login(body: { username: string; password: string }) {
  const response = await axiosInstance.post('/auth/sign-in', body);

  return response.data;
}

export async function register(body: { username: string; password: string }) {
  const response = await axiosInstance.post('/auth/sign-up', body);
  return response.data;
}

export async function logout() {
  const response = await axiosInstance.post('/auth/logout');

  return response.data;
}

export async function getMe(): Promise<User> {
  const response = await axiosInstance.get('/users/me');

  return response.data;
}

export async function updateUser() {}
