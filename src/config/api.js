const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

export const API_URL = (configuredApiUrl || "http://localhost:4000").replace(
  /\/+$/,
  ""
);

export const API_BASE = `${API_URL}/api`;
