import axios from 'axios';
export const api=axios.create({timeout:15000,withCredentials:true});
// Explicitly disconnected until the commercial API contract is approved.
api.interceptors.request.use(()=>Promise.reject(new Error('API ainda não integrada.')));
export default api;
