import type { DashboardWeather } from "../types/weather";

type TimezoneInput = string | number;

type DateTimeOptions = Intl.DateTimeFormatOptions;

const formatWithTimezone = (
  timestamp: number,
  timezone: TimezoneInput,
  options: DateTimeOptions
) => {
  if (typeof timezone === "number") {
    const date = new Date((timestamp + timezone) * 1000);
    return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(date);
  }

  return new Intl.DateTimeFormat("en-US", {
    ...options,
    timeZone: timezone
  }).format(new Date(timestamp * 1000));
};

export const formatTemp = (value: number, units: "metric" | "imperial") => {
  const rounded = Math.round(value);
  return `${rounded} ${units === "metric" ? "C" : "F"}`;
};

export const formatSpeed = (value: number, units: "metric" | "imperial") => {
  if (units === "metric") return `${Math.round(value)} m/s`;
  return `${Math.round(value)} mph`;
};

export const formatPressure = (value: number) => `${value} hPa`;

export const formatPercent = (value: number) => `${Math.round(value)}%`;

export const formatDistance = (value: number, units: "metric" | "imperial") => {
  if (units === "metric") return `${(value / 1000).toFixed(1)} km`;
  return `${(value / 1609).toFixed(1)} mi`;
};

export const formatTime = (timestamp: number, timezone: TimezoneInput) => {
  return formatWithTimezone(timestamp, timezone, {
    hour: "numeric",
    minute: "2-digit"
  });
};

export const formatDay = (timestamp: number, timezone: TimezoneInput) => {
  return formatWithTimezone(timestamp, timezone, { weekday: "short" });
};

export const formatDate = (timestamp: number, timezone: TimezoneInput) => {
  return formatWithTimezone(timestamp, timezone, { month: "short", day: "numeric" });
};

export const formatFullDate = (timestamp: number, timezone: TimezoneInput) => {
  return formatWithTimezone(timestamp, timezone, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
};

export const windDirection = (deg: number) => {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
};

export const buildLocationLabel = (location: {
  name: string;
  state?: string;
  country: string;
}) => {
  return [location.name, location.state, location.country].filter(Boolean).join(", ");
};

export const getCurrentSummary = (weather?: DashboardWeather | null) => {
  if (!weather) return { description: "", icon: "" };
  const condition = weather.current.weather[0];
  return {
    description: condition?.description ?? "",
    icon: condition?.icon ?? ""
  };
};
