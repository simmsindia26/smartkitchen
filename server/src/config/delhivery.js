import "dotenv/config";

const DELHIVERY_BASE_URL =
  process.env.DELHIVERY_BASE_URL ||
  (process.env.DELHIVERY_ENV === "production"
    ? "https://track.delhivery.com"
    : "https://staging-express.delhivery.com");

export const delhiveryConfig = {
  baseURL: DELHIVERY_BASE_URL,
  token: process.env.DELHIVERY_API_TOKEN,
  environment: process.env.DELHIVERY_ENV || "staging",
};

if (!delhiveryConfig.token) {
  console.warn("Delhivery API token is not configured.");
}