import { useMemo, useState } from "react";
import type { GeoLocation } from "../types/weather";
import { buildLocationLabel } from "../utils/format";

type SearchBarProps = {
  value: string;
  suggestions: GeoLocation[];
  isSearching: boolean;
  onChange: (value: string) => void;
  onSelect: (location: GeoLocation) => void;
  onSubmit: () => void;
  error?: string | null;
};

const SearchBar = ({
  value,
  suggestions,
  isSearching,
  onChange,
  onSelect,
  onSubmit,
  error
}: SearchBarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const suggestionItems = useMemo(
    () => suggestions.map((item) => ({
      key: `${item.lat}-${item.lon}`,
      label: buildLocationLabel(item),
      data: item
    })),
    [suggestions]
  );

  return (
    <div className="search">
      <div className={`search-input ${error ? "has-error" : ""}`}>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search city or airport"
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 120)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              setIsOpen(false);
              onSubmit();
            }
          }}
          aria-label="Search city"
        />
        <button className="search-button" onClick={onSubmit} type="button">
          Search
        </button>
      </div>
      {isSearching && <span className="search-hint">Searching...</span>}
      {error && <span className="search-error">{error}</span>}
      {isOpen && suggestionItems.length > 0 && (
        <div className="search-suggestions">
          {suggestionItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className="suggestion-item"
              onMouseDown={(event) => {
                event.preventDefault();
                onSelect(item.data);
              }}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
