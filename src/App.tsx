import { useEffect, useMemo, useState } from "react";
import { searchCities, getAirQuality, getCurrentWeather, getForecast } from "./api/openWeather";
import type { AirQualityResponse, GeoLocation, DashboardWeather } from "./types/weather";
import { buildLocationLabel } from "./utils/format";
import { useDebounce } from "./hooks/useDebounce";
import { configureLeafletIcons } from "./utils/map";
import { buildDashboardWeather } from "./utils/transform";
import TopBar from "./components/TopBar";
import CurrentConditions from "./components/CurrentConditions";
import HourlyForecast from "./components/HourlyForecast";
import Forecast5Day from "./components/Forecast5Day";
import ChartsPanel from "./components/ChartsPanel";
import AlertsPanel from "./components/AlertsPanel";
import AirQualityCard from "./components/AirQualityCard";
import MapPanel, { MapOverlay } from "./components/MapPanel";
import {
  AirQualitySkeleton,
  AlertsSkeleton,
  ChartsSkeleton,
  ForecastSkeleton,
  HourlySkeleton,
  MapSkeleton,
  MetricsSkeleton
} from "./components/Skeletons";

const DEFAULT_LOCATION: GeoLocation = {
  name: "Bengaluru",
  state: "Karnataka",
  country: "IN",
  lat: 12.9716,
  lon: 77.5946
};

const App = () => {
  const [query, setQuery] = useState(buildLocationLabel(DEFAULT_LOCATION));
  const [selectedLocation, setSelectedLocation] = useState<GeoLocation>(DEFAULT_LOCATION);
  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [weather, setWeather] = useState<DashboardWeather | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityResponse | null>(null);
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [mapOverlay, setMapOverlay] = useState<MapOverlay>("temp");
  const [animationKey, setAnimationKey] = useState(0);

  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    configureLeafletIcons();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    const loadSuggestions = async () => {
      if (!debouncedQuery.trim()) {
        setSuggestions([]);
        setSearchError(null);
        return;
      }

      setIsSearching(true);
      try {
        const results = await searchCities(debouncedQuery, controller.signal);
        if (!isActive) return;
        setSuggestions(results);
        setSearchError(null);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          if (!isActive) return;
          setSearchError((err as Error).message ?? "Unable to fetch suggestions.");
        }
      } finally {
        if (isActive) setIsSearching(false);
      }
    };

    void loadSuggestions();
    return () => {
      isActive = false;
      controller.abort();
    };
  }, [debouncedQuery]);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      setWeather(null);
      setAirQuality(null);

      const { lat, lon } = selectedLocation;
      const [currentResult, forecastResult, airResult] = await Promise.allSettled([
        getCurrentWeather(lat, lon, units, controller.signal),
        getForecast(lat, lon, units, controller.signal),
        getAirQuality(lat, lon, controller.signal)
      ]);

      if (!isActive) return;

      if (currentResult.status === "fulfilled" && forecastResult.status === "fulfilled") {
        setWeather(buildDashboardWeather(currentResult.value, forecastResult.value));
        setAnimationKey((prev) => prev + 1);
      } else {
        const failure = currentResult.status === "rejected" ? currentResult : forecastResult;
        setError(failure.reason?.message ?? "Unable to load weather data.");
      }

      if (airResult.status === "fulfilled") {
        setAirQuality(airResult.value);
      }

      setLoading(false);
    };

    void fetchWeather();
    return () => {
      isActive = false;
      controller.abort();
    };
  }, [selectedLocation, units]);

  const handleSelectLocation = (location: GeoLocation) => {
    setSelectedLocation(location);
    setQuery(buildLocationLabel(location));
    setSuggestions([]);
    setSearchError(null);
  };

  const handleSearchSubmit = async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchError("Enter a city name to search.");
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchCities(trimmed);
      if (results.length === 0) {
        setSearchError("No matching cities found.");
        return;
      }
      handleSelectLocation(results[0]);
    } catch (err) {
      setSearchError((err as Error).message ?? "Unable to search city.");
    } finally {
      setIsSearching(false);
    }
  };

  const locationLabel = useMemo(
    () => buildLocationLabel(selectedLocation),
    [selectedLocation]
  );

  return (
    <div className="app">
      <div className="app-bg" />
      <TopBar
        query={query}
        suggestions={suggestions}
        isSearching={isSearching}
        onQueryChange={setQuery}
        onSelectLocation={handleSelectLocation}
        onSearchSubmit={handleSearchSubmit}
        error={searchError}
        weather={weather}
        locationLabel={locationLabel}
        units={units}
        onToggleUnits={() =>
          setUnits((prev) => (prev === "metric" ? "imperial" : "metric"))
        }
      />

      {error ? <div className="error-banner">{error}</div> : null}

      <main className="dashboard" key={animationKey}>
        <section className="dashboard-left">
          {loading || !weather ? <MetricsSkeleton /> : <CurrentConditions weather={weather} units={units} />}
          {loading || !weather ? <AlertsSkeleton /> : <AlertsPanel weather={weather} units={units} />}
          {loading ? <AirQualitySkeleton /> : <AirQualityCard airQuality={airQuality} />}
        </section>

        <section className="dashboard-center">
          {loading || !weather ? <ChartsSkeleton /> : <ChartsPanel weather={weather} units={units} />}
          {loading || !weather ? <HourlySkeleton /> : <HourlyForecast weather={weather} units={units} />}
          {loading || !weather ? <ForecastSkeleton /> : <Forecast5Day weather={weather} units={units} />}
        </section>

        <section className="dashboard-right">
          {loading || !weather ? (
            <MapSkeleton />
          ) : (
            <MapPanel location={selectedLocation} overlay={mapOverlay} onOverlayChange={setMapOverlay} />
          )}
        </section>
      </main>

      <footer className="app-footer">Copyright Abhishek KS 2024, Bengaluru</footer>
    </div>
  );
};

export default App;
