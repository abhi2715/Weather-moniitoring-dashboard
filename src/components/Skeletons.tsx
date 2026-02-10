const MetricSkeleton = () => (
  <div className="metric">
    <div className="skeleton skeleton-label" />
    <div className="skeleton skeleton-value" />
  </div>
);

const CardHeaderSkeleton = () => (
  <header className="panel-header">
    <div className="skeleton skeleton-title" />
    <div className="skeleton skeleton-badge" />
  </header>
);

export const MetricsSkeleton = () => (
  <section className="card panel">
    <CardHeaderSkeleton />
    <div className="metrics-grid">
      {Array.from({ length: 8 }).map((_, index) => (
        <MetricSkeleton key={index} />
      ))}
    </div>
  </section>
);

export const HourlySkeleton = () => (
  <section className="card panel">
    <CardHeaderSkeleton />
    <div className="hourly-scroll">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="hour-chip">
          <div className="skeleton skeleton-label" />
          <div className="skeleton skeleton-icon" />
          <div className="skeleton skeleton-value" />
          <div className="skeleton skeleton-badge" />
        </div>
      ))}
    </div>
  </section>
);

export const ForecastSkeleton = () => (
  <section className="card panel">
    <CardHeaderSkeleton />
    <div className="forecast-grid">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="forecast-card">
          <div className="skeleton skeleton-label" />
          <div className="skeleton skeleton-icon" />
          <div className="skeleton skeleton-value" />
        </div>
      ))}
    </div>
  </section>
);

export const ChartsSkeleton = () => (
  <section className="panel charts-panel">
    <CardHeaderSkeleton />
    <div className="charts-grid">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="card chart-card">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-subtitle" />
          <div className="skeleton skeleton-chart" />
        </div>
      ))}
    </div>
  </section>
);

export const AlertsSkeleton = () => (
  <section className="card panel">
    <CardHeaderSkeleton />
    <div className="alert-list">
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="alert">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
        </div>
      ))}
    </div>
  </section>
);

export const AirQualitySkeleton = () => (
  <section className="card panel">
    <CardHeaderSkeleton />
    <div className="aqi">
      <div className="skeleton skeleton-aqi" />
      <div className="skeleton skeleton-line" />
    </div>
  </section>
);

export const MapSkeleton = () => (
  <section className="card panel map-panel">
    <CardHeaderSkeleton />
    <div className="map-toolbar">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="skeleton skeleton-chip" />
      ))}
    </div>
    <div className="map-wrap">
      <div className="skeleton skeleton-map" />
    </div>
  </section>
);
