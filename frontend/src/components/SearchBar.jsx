import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  const clear = () => { setValue(""); onSearch(""); };

  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search by name or department…"
        value={value}
        onChange={handleChange}
        className="search-input"
      />
      {value && <button className="clear-btn" onClick={clear}>×</button>}
    </div>
  );
}
