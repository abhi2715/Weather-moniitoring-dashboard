import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler,
  Legend
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import type { DashboardWeather } from "../types/weather";
import { formatTemp, formatTime, formatPercent, formatSpeed } from "../utils/format";

ChartJS.register(
  LineElement,
  BarElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler,
  Legend
);

type ChartsPanelProps = {
  weather: DashboardWeather;
  units: "metric" | "imperial";
};

const ChartsPanel = ({ weather, units }: ChartsPanelProps) => {
  const hours = weather.hourly.slice(0, 12);
  const labels = hours.map((hour) => formatTime(hour.dt, weather.timezone));

  const tempData = {
    labels,
    datasets: [
      {
        label: "Temperature",
        data: hours.map((hour) => hour.temp),
        borderColor: "rgba(77, 163, 255, 0.9)",
        backgroundColor: "rgba(77, 163, 255, 0.2)",
        tension: 0.4,
        fill: true,
        pointRadius: 3
      }
    ]
  };

  const humidityWindData = {
    labels,
    datasets: [
      {
        label: "Humidity",
        data: hours.map((hour) => hour.humidity),
        borderColor: "rgba(110, 231, 183, 0.85)",
        backgroundColor: "rgba(110, 231, 183, 0.15)",
        tension: 0.35,
        fill: true,
        pointRadius: 2
      },
      {
        label: "Wind Speed",
        data: hours.map((hour) => hour.wind_speed),
        borderColor: "rgba(245, 158, 11, 0.8)",
        backgroundColor: "rgba(245, 158, 11, 0.15)",
        tension: 0.35,
        fill: false,
        pointRadius: 2
      }
    ]
  };

  const precipData = {
    labels,
    datasets: [
      {
        label: "Precipitation Probability",
        data: hours.map((hour) => Math.round(hour.pop * 100)),
        backgroundColor: "rgba(59, 130, 246, 0.65)",
        borderRadius: 8
      }
    ]
  };

  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#c7d2fe",
          boxWidth: 10,
          boxHeight: 10
        }
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        borderColor: "rgba(148, 163, 184, 0.3)",
        borderWidth: 1,
        padding: 12,
        titleColor: "#e2e8f0",
        bodyColor: "#cbd5f5"
      }
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(148,163,184,0.08)" }
      },
      y: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(148,163,184,0.08)" }
      }
    }
  };

  return (
    <section className="panel charts-panel">
      <header className="panel-header">
        <h2>Weather Trends</h2>
        <span className="panel-meta">Hourly analytics</span>
      </header>
      <div className="charts-grid">
        <div className="card chart-card">
          <h3>Temperature</h3>
          <p className="chart-subtitle">Next 36 hours</p>
          <div className="chart-wrap">
            <Line
              data={tempData}
              options={{
                ...baseOptions,
                plugins: {
                  ...baseOptions.plugins,
                  tooltip: {
                    ...baseOptions.plugins.tooltip,
                    callbacks: {
                      label: (ctx: any) =>
                        `${ctx.dataset.label}: ${formatTemp(ctx.parsed.y, units)}`
                    }
                  }
                }
              }}
            />
          </div>
        </div>
        <div className="card chart-card">
          <h3>Humidity & Wind</h3>
          <p className="chart-subtitle">Comfort signals</p>
          <div className="chart-wrap">
            <Line
              data={humidityWindData}
              options={{
                ...baseOptions,
                plugins: {
                  ...baseOptions.plugins,
                  tooltip: {
                    ...baseOptions.plugins.tooltip,
                    callbacks: {
                      label: (ctx: any) => {
                        if (ctx.dataset.label === "Humidity") {
                          return `${ctx.dataset.label}: ${formatPercent(ctx.parsed.y)}`;
                        }
                        return `${ctx.dataset.label}: ${formatSpeed(ctx.parsed.y, units)}`;
                      }
                    }
                  }
                }
              }}
            />
          </div>
        </div>
        <div className="card chart-card">
          <h3>Precipitation Probability</h3>
          <p className="chart-subtitle">Rain risk overview</p>
          <div className="chart-wrap">
            <Bar
              data={precipData}
              options={{
                ...baseOptions,
                plugins: {
                  ...baseOptions.plugins,
                  tooltip: {
                    ...baseOptions.plugins.tooltip,
                    callbacks: {
                      label: (ctx: any) =>
                        `${ctx.dataset.label}: ${formatPercent(ctx.parsed.y)}`
                    }
                  },
                  legend: { display: false }
                },
                scales: {
                  ...baseOptions.scales,
                  y: { ...baseOptions.scales.y, max: 100 }
                }
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChartsPanel;
