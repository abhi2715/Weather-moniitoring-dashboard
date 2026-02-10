import type { AirQualityResponse } from "../types/weather";

const aqiMap = [
  { label: "Good", className: "aqi-good" },
  { label: "Fair", className: "aqi-fair" },
  { label: "Moderate", className: "aqi-moderate" },
  { label: "Poor", className: "aqi-poor" },
  { label: "Very Poor", className: "aqi-very-poor" }
];

type AirQualityCardProps = {
  airQuality: AirQualityResponse | null;
};

const AirQualityCard = ({ airQuality }: AirQualityCardProps) => {
  const aqi = airQuality?.list[0]?.main?.aqi ?? 0;
  const descriptor = aqiMap[aqi - 1] ?? { label: "Unavailable", className: "aqi-unknown" };
  const components = airQuality?.list[0]?.components;

  return (
    <section className="card panel">
      <header className="panel-header">
        <h2>Air Quality Index</h2>
        <span className="panel-meta">AQI scale</span>
      </header>
      <div className="aqi">
        <div className={`aqi-badge ${descriptor.className}`}>
          <strong>{aqi || "-"}</strong>
          <span>{descriptor.label}</span>
        </div>
        {components ? (
          <div className="aqi-components">
            <div>
              <span>PM2.5</span>
              <strong>{components.pm2_5.toFixed(1)}</strong>
            </div>
            <div>
              <span>PM10</span>
              <strong>{components.pm10.toFixed(1)}</strong>
            </div>
            <div>
              <span>O3</span>
              <strong>{components.o3.toFixed(1)}</strong>
            </div>
          </div>
        ) : (
          <p className="muted">Air quality data unavailable.</p>
        )}
      </div>
    </section>
  );
};

export default AirQualityCard;
