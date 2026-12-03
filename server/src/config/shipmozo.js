import axios from "axios";
const baseURL = (process.env.SHIPMOZO_BASE_URL || "https://shipping-api.com/app/api/v1").replace(/\/+$/, "");
const publicKey = process.env.SHIPMOZO_PUBLIC_KEY;
const privateKey = process.env.SHIPMOZO_PRIVATE_KEY;
const publicHeader = process.env.SHIPMOZO_PUBLIC_KEY_HEADER;
const privateHeader = process.env.SHIPMOZO_PRIVATE_KEY_HEADER;
export const shipmozo = axios.create({ baseURL, timeout: 30000, headers: { "Content-Type": "application/json" } });
shipmozo.interceptors.request.use((config) => {
  if (!publicKey || !privateKey || !publicHeader || !privateHeader) throw new Error("Shipmozo credentials or confirmed header names are missing.");
  config.headers[publicHeader] = publicKey;
  config.headers[privateHeader] = privateKey;
  return config;
});
export default shipmozo;
