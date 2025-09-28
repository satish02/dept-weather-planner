import axios from "axios";
const BASE_URL = "https://dtnl-frontend-case.vercel.app";
const api = axios.create({ baseURL: BASE_URL });
//console.log(import.meta.env.VITE_API_URL);

export async function getData(url) {
  const { data } = await api.get(url);
  return data;
}

export async function getForecastDetailById(param) {
  const { data } = await api.get(param);
  return data;
}
