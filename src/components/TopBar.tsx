import type { DashboardWeather } from "../types/weather";
import { formatTemp, formatTime } from "../utils/format";
import SearchBar from "./SearchBar";
import type { GeoLocation } from "../types/weather";

type TopBarProps = {
  query: string;
  suggestions: GeoLocation[];
  isSearching: boolean;
  onQueryChange: (value: string) => void;
  onSelectLocation: (location: GeoLocation) => void;
  onSearchSubmit: () => void;
  error?: string | null;
  weather: DashboardWeather | null;
  locationLabel: string;
  units: "metric" | "imperial";
  onToggleUnits: () => void;
};

const TopBar = ({
  query,
  suggestions,
  isSearching,
  onQueryChange,
  onSelectLocation,
  onSearchSubmit,
  error,
  weather,
  locationLabel,
  units,
  onToggleUnits
}: TopBarProps) => {
  const condition = weather?.current.weather[0];

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="app-title">Weather Dashboard</h1>
        <p className="app-subtitle">Advanced Weather Intelligence</p>
      </div>
      <div className="topbar-center">
        <SearchBar
          value={query}
          suggestions={suggestions}
          isSearching={isSearching}
          onChange={onQueryChange}
          onSelect={onSelectLocation}
          onSubmit={onSearchSubmit}
          error={error}
        />
      </div>
      <div className="topbar-right">
        <div className="current-summary">
          <div>
            <p className="current-location">{locationLabel}</p>
            <p className="current-time">
              {weather ? formatTime(weather.current.dt, weather.timezone) : "--"}
            </p>
          </div>
          <div className="current-temp">
            {weather ? formatTemp(weather.current.temp, units) : "--"}
          </div>
          <div className="current-condition">
            {condition?.icon ? (
              <img
                src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                alt={condition.description}
              />
            ) : null}
            <span>{condition?.main ?? ""}</span>
          </div>
        </div>
        <button
          className="unit-toggle"
          onClick={onToggleUnits}
          type="button"
          aria-label="Toggle temperature units"
        >
          <span className={units === "metric" ? "active" : ""}>C</span>
          <span className={units === "imperial" ? "active" : ""}>F</span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
