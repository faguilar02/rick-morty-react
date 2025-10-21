import { useState, type KeyboardEvent } from "react";

import "./SearchBar.css";
interface Props {
  onQuery: (query: string) => void;
}
export const SearchBar = ({ onQuery }: Props) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    onQuery(query);
  };

  const handleKeyEnterDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  const resetQuery = () => {
    setQuery("");
    onQuery("");
  };

  return (
    <div className="flex gap-3">
      <div className="relative flex-1">
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyEnterDown}
          autoFocus
          placeholder="Busca un personaje de Rick y Morty ..."
          className="search-input w-full"
        />

        {query && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-extrabold hover:text-black hover:cursor-pointer transition-colors"
            aria-label="Limpiar búsqueda"
            onClick={resetQuery}
          >
            ✕
          </button>
        )}
      </div>

      <button
        className="h-[3rem] w-auto p-3 rounded-xl bg-green-500 text-white text-md font-semibold cursor-pointer hover:bg-green-600"
        onClick={handleSearch}
      >
        Buscar
      </button>
    </div>
  );
};
