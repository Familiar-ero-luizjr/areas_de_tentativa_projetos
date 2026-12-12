import axios, { type AxiosInstance } from 'axios';
let instance: AxiosInstance | undefined;
export function api(): AxiosInstance {
  const baseURL = process.env.NEXT_PUBLIC_API_URL;
  if (!baseURL) throw new Error('API de teste não configurada');
  return (instance ??= axios.create({ baseURL, timeout: 5000 }));
}
