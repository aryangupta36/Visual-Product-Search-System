import Icon from "./Icon";

export default function ControlsBar({ sortBy, setSortBy, viewMode, setViewMode, count }) {
  return (
    <div className="controls-bar">
      <p className="results-count">
        <Icon name="sparkles" size={14} className="inline-icon" /> {count} results
      </p>
      <div className="controls-actions">
        <label className="sort-control">
          <Icon name="sort" size={14} className="inline-icon" />
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="similarity">Sort by similarity</option>
            <option value="rating">Sort by rating</option>
            <option value="priceLow">Price: low to high</option>
            <option value="priceHigh">Price: high to low</option>
          </select>
        </label>
        <div className="toggle-group" role="group" aria-label="Grid or list view">
          <button
            type="button"
            className={viewMode === "grid" ? "active" : ""}
            onClick={() => setViewMode("grid")}
          >
            <Icon name="grid" size={14} className="inline-icon" /> Grid
          </button>
          <button
            type="button"
            className={viewMode === "list" ? "active" : ""}
            onClick={() => setViewMode("list")}
          >
            <Icon name="list" size={14} className="inline-icon" /> List
          </button>
        </div>
      </div>
    </div>
  );
}

