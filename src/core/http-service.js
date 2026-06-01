import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;
// const BASE_URL = "/api/fakeServer";

// برای لاگین رجیستر که توکن نمیخوامیم
export const httpService = axios.create({
  baseURL: BASE_URL,
});

// برای گرفتن دیتاها که باید حتما دسترسی به توکن داشته باشیم براش
export const httpServiceInterceptoredService = axios.create({
  baseURL: BASE_URL,
});
httpServiceInterceptoredService.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token") || "";
    if (token) {
      config.headers = {
        ...config.headers, // ✅ حفظ کردن هدرهای قبلی
        Authorization: `Bearer ${token}`,
      };
    }
    return config;
  },
  (error) => Promise.reject(error),
);
httpServiceInterceptoredService.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === 401) {
      window.location.href = "/login"; //روش جاوااسکریپت برا رفتن به روت خاص
    }
    return Promise.reject(error);
  },
);
