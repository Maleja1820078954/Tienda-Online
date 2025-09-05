import './Search.css';

function Search() {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Buscar productos..."
        className="search-input"
      />
      <button className="search-button">🔍</button>
    </div>
  );
}

export default Search;
