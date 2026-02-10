import type {
  AirQualityResponse,
  CurrentWeatherResponse,
  ForecastResponse,
  GeoLocation
} from "../types/weather";

const API_KEY = import.meta.env.VITE_OWM_API_KEY as string | undefined;
const BASE_URL = "https://api.openweathermap.org";

const ensureApiKey = () => {
  if (!API_KEY) {
    throw new Error(
      "Missing OpenWeather API key. Add VITE_OWM_API_KEY to your .env file."
    );
  }
};

const buildUrl = (path: string, params: Record<string, string | number | boolean>) => {
  const url = new URL(`${BASE_URL}${path}`);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });
  return url.toString();
};

const fetchJson = async <T>(url: string, signal?: AbortSignal): Promise<T> => {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = (await res.json()) as { message?: string };
      if (data?.message) message = data.message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
};

export const searchCities = async (
  query: string,
  signal?: AbortSignal
): Promise<GeoLocation[]> => {
  ensureApiKey();
  if (!query.trim()) return [];
  const url = buildUrl("/geo/1.0/direct", {
    q: query,
    limit: 5,
    appid: API_KEY
  });
  return fetchJson<GeoLocation[]>(url, signal);
};

export const getCurrentWeather = async (
  lat: number,
  lon: number,
  units: "metric" | "imperial",
  signal?: AbortSignal
): Promise<CurrentWeatherResponse> => {
  ensureApiKey();
  const url = buildUrl("/data/2.5/weather", {
    lat,
    lon,
    units,
    appid: API_KEY
  });
  return fetchJson<CurrentWeatherResponse>(url, signal);
};

export const getForecast = async (
  lat: number,
  lon: number,
  units: "metric" | "imperial",
  signal?: AbortSignal
): Promise<ForecastResponse> => {
  ensureApiKey();
  const url = buildUrl("/data/2.5/forecast", {
    lat,
    lon,
    units,
    appid: API_KEY
  });
  return fetchJson<ForecastResponse>(url, signal);
};

export const getAirQuality = async (
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<AirQualityResponse> => {
  ensureApiKey();
  const url = buildUrl("/data/2.5/air_pollution", {
    lat,
    lon,
    appid: API_KEY
  });
  return fetchJson<AirQualityResponse>(url, signal);
};
