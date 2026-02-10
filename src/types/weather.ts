export type GeoLocation = {
  name: string;
  lat: number;
  lon: number;
  state?: string;
  country: string;
};

export type WeatherCondition = {
  id: number;
  main: string;
  description: string;
  icon: string;
};

export type CurrentWeatherResponse = {
  coord: { lat: number; lon: number };
  weather: WeatherCondition[];
  main: {
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  name: string;
};

export type ForecastResponse = {
  list: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      pressure: number;
      humidity: number;
      temp_min: number;
      temp_max: number;
    };
    weather: WeatherCondition[];
    clouds: { all: number };
    wind: { speed: number; deg: number };
    visibility?: number;
    pop: number;
    dt_txt: string;
  }>;
  city: {
    name: string;
    coord: { lat: number; lon: number };
    country: string;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
};

export type DashboardWeather = {
  lat: number;
  lon: number;
  timezone: number;
  current: {
    dt: number;
    sunrise: number;
    sunset: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
    uvi?: number | null;
    weather: WeatherCondition[];
  };
  hourly: Array<{
    dt: number;
    temp: number;
    pressure: number;
    humidity: number;
    wind_speed: number;
    wind_deg: number;
    pop: number;
    weather: WeatherCondition[];
  }>;
  daily: Array<{
    dt: number;
    temp: {
      min: number;
      max: number;
      day: number;
      night: number;
    };
    humidity: number;
    wind_speed: number;
    wind_deg: number;
    pop: number;
    weather: WeatherCondition[];
  }>;
  alerts?: Array<{
    sender_name: string;
    event: string;
    start: number;
    end: number;
    description: string;
    tags?: string[];
  }>;
};

export type AirQualityResponse = {
  coord: { lat: number; lon: number };
  list: Array<{
    main: { aqi: number };
    components: {
      co: number;
      no: number;
      no2: number;
      o3: number;
      so2: number;
      pm2_5: number;
      pm10: number;
      nh3: number;
    };
    dt: number;
  }>;
};
