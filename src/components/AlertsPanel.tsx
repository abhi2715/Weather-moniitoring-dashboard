import type { DashboardWeather } from "../types/weather";
import { formatFullDate } from "../utils/format";
import { buildSmartAlerts, getAlertSeverity, AlertItem } from "../utils/alerts";

type AlertsPanelProps = {
  weather: DashboardWeather;
  units: "metric" | "imperial";
};

const AlertsPanel = ({ weather, units }: AlertsPanelProps) => {
  const systemAlerts: AlertItem[] = (weather.alerts ?? []).map((alert) => ({
    title: alert.event,
    description: `${formatFullDate(alert.start, weather.timezone)} - ${formatFullDate(
      alert.end,
      weather.timezone
    )}`,
    severity: getAlertSeverity(alert.event),
    source: alert.sender_name
  }));

  const smartAlerts = buildSmartAlerts(weather, units);
  const allAlerts = [...systemAlerts, ...smartAlerts];

  return (
    <section className="card panel">
      <header className="panel-header">
        <h2>Alerts & Intelligence</h2>
        <span className="panel-meta">Risk signals</span>
      </header>
      {allAlerts.length === 0 ? (
        <div className="empty-state">No active alerts. Conditions are stable.</div>
      ) : (
        <div className="alert-list">
          {allAlerts.map((alert, index) => (
            <div key={`${alert.title}-${index}`} className={`alert alert-${alert.severity}`}>
              <div>
                <h3>{alert.title}</h3>
                <p>{alert.description}</p>
                {alert.source ? <span>Source: {alert.source}</span> : null}
              </div>
              <span className="alert-pill">{alert.severity}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default AlertsPanel;
