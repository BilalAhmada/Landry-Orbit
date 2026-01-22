import axios from "axios";

// import { baseURL } from "src/services/authService/authAxiosService";
const baseURL = "http://localhost:5050";

export const customHeaders = () => ({
  Accept: "application/json",
});

const newAxios = axios.create({
  baseURL,
  headers: customHeaders(),
});

newAxios.interceptors.request.use(
  (config) => config,
  (error) => {
    console.log("👩‍🦰🔺 Request error:", error);
    return Promise.reject(error);
  }
);

newAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("👩‍🦰🔺 Response error:", error);
    return Promise.reject(error);
  }
);

export default newAxios;
