import axios from "axios";
import Cookies from "js-cookie";

export const useAxios = () => {
  const token = Cookies.get("token");

  const api = axios.create({
    // baseURL: "https://citizen-api.gcdev.co/api/",
    // baseURL: "https://services-api.gcc.iq/api/",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    validateStatus: function (status) {
      return (
        (status >= 200 && status < 300) ||
        status === 400 ||
        status === 401 ||
        status === 403 ||
        status === 404 ||
        status === 500
      );
    },
  });

  api.interceptors.request.use(
    (config) => {
      const token = Cookies.get("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  return api;
};
