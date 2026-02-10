import type { DashboardWeather } from "../types/weather";
import { formatTemp, formatTime, formatPercent } from "../utils/format";

type HourlyForecastProps = {
  weather: DashboardWeather;
  units: "metric" | "imperial";
};

const HourlyForecast = ({ weather, units }: HourlyForecastProps) => {
  const hours = weather.hourly.slice(0, 12);

  return (
    <section className="card panel">
      <header className="panel-header">
        <h2>Hourly Outlook</h2>
        <span className="panel-meta">Next 36 hours</span>
      </header>
      <div className="hourly-scroll">
        {hours.map((hour) => {
          const condition = hour.weather[0];
          return (
            <div key={hour.dt} className="hour-chip">
              <p>{formatTime(hour.dt, weather.timezone)}</p>
              {condition?.icon ? (
                <img
                  src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                  alt={condition.description}
                />
              ) : null}
              <strong>{formatTemp(hour.temp, units)}</strong>
              <span>{formatPercent(hour.pop * 100)}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HourlyForecast;
