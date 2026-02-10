import type { DashboardWeather } from "../types/weather";

export type AlertSeverity = "low" | "moderate" | "high" | "extreme";

export type AlertItem = {
  title: string;
  description: string;
  severity: AlertSeverity;
  source?: string;
};

const keywordSeverity: Array<{ keywords: string[]; severity: AlertSeverity }> = [
  { keywords: ["tornado", "hurricane", "typhoon"], severity: "extreme" },
  { keywords: ["storm", "blizzard"], severity: "high" },
  { keywords: ["heat", "freeze", "flood", "wildfire"], severity: "high" },
  { keywords: ["wind", "rain", "snow", "fog"], severity: "moderate" }
];

export const getAlertSeverity = (event: string): AlertSeverity => {
  const normalized = event.toLowerCase();
  const match = keywordSeverity.find(({ keywords }) =>
    keywords.some((keyword) => normalized.includes(keyword))
  );
  return match?.severity ?? "low";
};

export const buildSmartAlerts = (
  weather: DashboardWeather,
  units: "metric" | "imperial"
): AlertItem[] => {
  const alerts: AlertItem[] = [];
  const current = weather.current;

  if (current.uvi != null && current.uvi >= 8) {
    alerts.push({
      title: "High UV Index",
      description: "UV levels are very high. Reduce direct sun exposure.",
      severity: "high"
    });
  } else if (current.uvi != null && current.uvi >= 6) {
    alerts.push({
      title: "Moderate UV Index",
      description: "UV levels are elevated. Wear sunscreen outdoors.",
      severity: "moderate"
    });
  }

  const windThreshold = units === "metric" ? 15 : 35;
  if (current.wind_speed >= windThreshold) {
    alerts.push({
      title: "Strong Winds",
      description: "Gusty conditions expected. Secure loose items.",
      severity: "moderate"
    });
  }

  if (current.visibility < 2000) {
    alerts.push({
      title: "Low Visibility",
      description: "Reduced visibility. Drive carefully and use lights.",
      severity: "moderate"
    });
  }

  if (current.temp >= (units === "metric" ? 35 : 95)) {
    alerts.push({
      title: "Heat Advisory",
      description: "High temperatures detected. Stay hydrated and avoid overexertion.",
      severity: "high"
    });
  }

  if (current.temp <= (units === "metric" ? -5 : 23)) {
    alerts.push({
      title: "Cold Advisory",
      description: "Freezing temperatures. Limit exposure and layer up.",
      severity: "moderate"
    });
  }

  return alerts;
};
