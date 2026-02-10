import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import type { GeoLocation } from "../types/weather";
import { buildLocationLabel } from "../utils/format";

type MapOverlay = "none" | "temp" | "clouds" | "precipitation";

type MapPanelProps = {
  location: GeoLocation;
  overlay: MapOverlay;
  onOverlayChange: (overlay: MapOverlay) => void;
};

const overlayLayers: Record<MapOverlay, string | null> = {
  none: null,
  temp: "temp_new",
  clouds: "clouds_new",
  precipitation: "precipitation_new"
};

const MapUpdater = ({ lat, lon }: { lat: number; lon: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], map.getZoom(), { animate: true });
  }, [lat, lon, map]);
  return null;
};

const MapPanel = ({ location, overlay, onOverlayChange }: MapPanelProps) => {
  const apiKey = import.meta.env.VITE_OWM_API_KEY as string | undefined;
  const overlayPath = overlayLayers[overlay];
  const overlayUrl = useMemo(() => {
    if (!overlayPath || !apiKey) return null;
    return `https://tile.openweathermap.org/map/${overlayPath}/{z}/{x}/{y}.png?appid=${apiKey}`;
  }, [overlayPath, apiKey]);

  return (
    <section className="card panel map-panel">
      <header className="panel-header">
        <h2>Weather Map</h2>
        <span className="panel-meta">Live overlays</span>
      </header>
      <div className="map-toolbar">
        {(
          [
            { id: "none", label: "Standard" },
            { id: "temp", label: "Temperature" },
            { id: "clouds", label: "Clouds" },
            { id: "precipitation", label: "Precipitation" }
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOverlayChange(item.id)}
            className={overlay === item.id ? "active" : ""}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="map-wrap">
        <MapContainer
          center={[location.lat, location.lon]}
          zoom={9}
          scrollWheelZoom
          className="map"
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {overlayUrl ? <TileLayer url={overlayUrl} opacity={0.5} /> : null}
          <Marker position={[location.lat, location.lon]}>
            <Popup>{buildLocationLabel(location)}</Popup>
          </Marker>
          <MapUpdater lat={location.lat} lon={location.lon} />
        </MapContainer>
      </div>
    </section>
  );
};

export type { MapOverlay };
export default MapPanel;
