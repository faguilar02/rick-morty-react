import { rickMortyApi } from "../api/rick-morty.api";
import type {
  RickMortyCharactersResponse,
} from "../interfaces/get-all-characters.response";

export const getCharacters = async (
  page: string = "1"
): Promise<RickMortyCharactersResponse> => {
  const characters = await rickMortyApi<RickMortyCharactersResponse>(
    "/character",
    {
      params: {
        page: page,
      },
    }
  );

  return characters.data;
};

export const getCharacter = async (
  searchTerm: string, searchPage:string
): Promise<RickMortyCharactersResponse> => {
  const characters = await rickMortyApi<RickMortyCharactersResponse>(
    "/character/",
    {
      params: {
        page: searchPage,
        name: searchTerm,
        
      },
    }
  );

  return characters.data;
};
