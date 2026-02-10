import type { CurrentWeatherResponse, ForecastResponse, DashboardWeather } from "../types/weather";

const getLocalDateKey = (timestamp: number, offset: number) => {
  const date = new Date((timestamp + offset) * 1000);
  return date.toISOString().split("T")[0];
};

const getLocalHour = (timestamp: number, offset: number) => {
  const date = new Date((timestamp + offset) * 1000);
  return date.getUTCHours();
};

const getClosestByHour = (items: ForecastResponse["list"], offset: number, targetHour: number) => {
  return items.reduce((closest, item) => {
    const diff = Math.abs(getLocalHour(item.dt, offset) - targetHour);
    const closestDiff = Math.abs(getLocalHour(closest.dt, offset) - targetHour);
    return diff < closestDiff ? item : closest;
  }, items[0]);
};

const average = (values: number[]) => {
  if (values.length === 0) return 0;
  const total = values.reduce((sum, value) => sum + value, 0);
  return total / values.length;
};

export const buildDashboardWeather = (
  current: CurrentWeatherResponse,
  forecast: ForecastResponse
): DashboardWeather => {
  const offset = current.timezone;

  const hourly = forecast.list.map((item) => ({
    dt: item.dt,
    temp: item.main.temp,
    pressure: item.main.pressure,
    humidity: item.main.humidity,
    wind_speed: item.wind.speed,
    wind_deg: item.wind.deg,
    pop: item.pop,
    weather: item.weather
  }));

  const grouped = forecast.list.reduce<Record<string, ForecastResponse["list"]>>(
    (acc, item) => {
      const key = getLocalDateKey(item.dt, offset);
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    },
    {}
  );

  const daily = Object.values(grouped).map((items) => {
    const temps = items.map((item) => item.main.temp);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const dayItem = getClosestByHour(items, offset, 12);
    const nightItem = getClosestByHour(items, offset, 0);

    return {
      dt: items[0].dt,
      temp: {
        min,
        max,
        day: dayItem.main.temp,
        night: nightItem.main.temp
      },
      humidity: Math.round(average(items.map((item) => item.main.humidity))),
      wind_speed: average(items.map((item) => item.wind.speed)),
      wind_deg: Math.round(average(items.map((item) => item.wind.deg))),
      pop: Math.max(...items.map((item) => item.pop)),
      weather: dayItem.weather
    };
  });

  return {
    lat: current.coord.lat,
    lon: current.coord.lon,
    timezone: current.timezone,
    current: {
      dt: current.dt,
      sunrise: current.sys.sunrise,
      sunset: current.sys.sunset,
      temp: current.main.temp,
      feels_like: current.main.feels_like,
      pressure: current.main.pressure,
      humidity: current.main.humidity,
      clouds: current.clouds.all,
      visibility: current.visibility,
      wind_speed: current.wind.speed,
      wind_deg: current.wind.deg,
      uvi: null,
      weather: current.weather
    },
    hourly,
    daily
  };
};
