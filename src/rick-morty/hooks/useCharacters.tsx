import { useState, useRef, useEffect } from "react";
import {
  getCharacter,
  getCharacters,
} from "../actions/get-characters-by-query.action";
import type { RickMortyCharactersResponse } from "../interfaces/get-all-characters.response";
import axios from "axios";

export const useCharacters = (page: number, searchTerm: string) => {
  const [characters, setCharacters] = useState<RickMortyCharactersResponse>();
  const charactersCache = useRef<Record<string, RickMortyCharactersResponse>>(
    {}
  );
  useEffect(() => {
    const searchPage = String(page);
    const key = searchTerm ? `${searchPage}-${searchTerm}` : searchPage;
    if (charactersCache.current[key]) {
      setCharacters(charactersCache.current[key]);
      return;
    }

    (async () => {
      try {
        const characters = searchTerm
          ? await getCharacter(searchTerm, searchPage)
          : await getCharacters(key);
        charactersCache.current[key] = characters;
        setCharacters(characters);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          setCharacters(undefined);
        }
      }
    })();
  }, [page, searchTerm]);

  return {
    characters,
  };
};
