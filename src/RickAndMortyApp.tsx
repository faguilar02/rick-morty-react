import { Header } from "./rick-morty/components/Header";
import { SearchBar } from "./shared/components/search-bar/SearchBar";
import { CharactersList } from "./rick-morty/components/CharactersList";
import { Pagination } from "./shared/components/pagination/Pagination";
import { useCharacters } from "./rick-morty/hooks/useCharacters";
import { usePagination } from "./shared/hooks/usePagination";
import { useState } from "react";

export const RickAndMortyApp = () => {
  const { page, handleNextPage, handlePreviosPage, resetPagination } =
    usePagination();
  const [searchTerm, setSearchTerm] = useState("");
  const { characters } = useCharacters(page, searchTerm);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-blue-900 via-purple-900 to-black flex flex-col items-center gap-5 pb-8">
        <Header />
        <SearchBar onQuery={handleSearch} />

        {/* Paginación superior */}
        <Pagination
          totalPages={characters?.info.pages ?? 0}
          page={page}
          onNextPage={handleNextPage}
          onPrevPage={handlePreviosPage}
        />

        <CharactersList response={characters!} />

        {/* Paginación inferior */}
        <Pagination
          totalPages={characters?.info.pages ?? 0}
          page={page}
          onNextPage={handleNextPage}
          onPrevPage={handlePreviosPage}
        />
      </div>
    </>
  );
};
