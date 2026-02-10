import type { DashboardWeather } from "../types/weather";
import {
  formatDistance,
  formatPressure,
  formatSpeed,
  formatTemp,
  formatTime,
  formatPercent,
  windDirection
} from "../utils/format";

type CurrentConditionsProps = {
  weather: DashboardWeather;
  units: "metric" | "imperial";
};

const CurrentConditions = ({ weather, units }: CurrentConditionsProps) => {
  const current = weather.current;

  const metrics = [
    {
      label: "Feels Like",
      value: formatTemp(current.feels_like, units)
    },
    {
      label: "Humidity",
      value: formatPercent(current.humidity)
    },
    {
      label: "Wind",
      value: `${formatSpeed(current.wind_speed, units)} ${windDirection(current.wind_deg)}`
    },
    {
      label: "Pressure",
      value: formatPressure(current.pressure)
    },
    {
      label: "Visibility",
      value: formatDistance(current.visibility, units)
    },
    {
      label: "UV Index",
      value: current.uvi != null ? current.uvi.toFixed(1) : "N/A"
    },
    {
      label: "Sunrise",
      value: formatTime(current.sunrise, weather.timezone)
    },
    {
      label: "Sunset",
      value: formatTime(current.sunset, weather.timezone)
    }
  ];

  return (
    <section className="card panel">
      <header className="panel-header">
        <h2>Current Conditions</h2>
        <span className="panel-meta">Updated live</span>
      </header>
      <div className="metrics-grid">
        {metrics.map((metric) => (
          <div key={metric.label} className="metric">
            <p>{metric.label}</p>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CurrentConditions;
