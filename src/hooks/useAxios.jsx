import axios from "axios";

export const useAxios = () => {
  const token =
    localStorage.getItem("accessToken") || localStorage.getItem("token");

  const api = axios.create({
    // baseURL: "http://192.168.100.198:4000/api/",
    baseURL: "http://82.112.227.155:5008/api/",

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
        status === 409 ||
        status === 500
      );
    },
  });

  api.interceptors.request.use(
    (config) => {
      const token =
        localStorage.getItem("accessToken") || localStorage.getItem("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  return api;
};
