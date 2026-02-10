import type { DashboardWeather } from "../types/weather";
import { formatTemp, formatDay, formatDate } from "../utils/format";

type Forecast5DayProps = {
  weather: DashboardWeather;
  units: "metric" | "imperial";
};

const Forecast5Day = ({ weather, units }: Forecast5DayProps) => {
  const days = weather.daily.slice(1, 6);

  return (
    <section className="card panel">
      <header className="panel-header">
        <h2>5-Day Forecast</h2>
        <span className="panel-meta">Daily outlook</span>
      </header>
      <div className="forecast-grid">
        {days.map((day) => {
          const condition = day.weather[0];
          return (
            <article key={day.dt} className="forecast-card">
              <div>
                <p className="forecast-day">{formatDay(day.dt, weather.timezone)}</p>
                <p className="forecast-date">{formatDate(day.dt, weather.timezone)}</p>
              </div>
              {condition?.icon ? (
                <img
                  src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                  alt={condition.description}
                />
              ) : null}
              <div className="forecast-range">
                <span>{formatTemp(day.temp.max, units)}</span>
                <span className="muted">{formatTemp(day.temp.min, units)}</span>
              </div>
              <p className="forecast-condition">{condition?.main}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Forecast5Day;
