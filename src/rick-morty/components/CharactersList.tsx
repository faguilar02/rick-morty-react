import type {
  RickMortyCharactersResponse,
  Status,
} from "../interfaces/get-all-characters.response";

interface Props {
  response: RickMortyCharactersResponse;
}

const getStatusColor = (status: Status): string => {
  const colors = {
    Alive: "bg-green-500",
    Dead: "bg-red-500",
    unknown: "bg-gray-500",
  };
  return colors[status];
};

export const CharactersList = ({ response }: Props) => {
  return (
    <div className="w-full max-w-7xl px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {response ? (
          response.results.map((character) => (
            <section
              key={character.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Imagen - Parte superior */}
              <div className="w-full h-48">
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Contenido - Parte inferior */}
              <div className="p-4">
                {/* Nombre del personaje */}
                <h2 className="text-white font-bold text-xl mb-2 truncate hover:text-orange-500 transition-colors duration-200 cursor-pointer">
                  {character.name}
                </h2>

                {/* Status y Species en una línea */}
                <div className="flex items-center gap-2 mb-3 text-white text-sm">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${getStatusColor(
                      character.status
                    )}`}
                  ></span>
                  <span className="truncate">
                    {character.status} - {character.species}
                  </span>
                </div>

                {/* Última ubicación */}
                <div className="mb-3">
                  <p className="text-gray-400 text-sm font-semibold mb-1">
                    Última ubicación:
                  </p>
                  <p className="text-white text-sm truncate hover:text-orange-500 transition-colors duration-200 cursor-pointer">
                    {character.location.name}
                  </p>
                </div>

                {/* Origen */}
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">
                    Origen:
                  </p>
                  <p className="text-white text-sm truncate hover:text-orange-500 transition-colors duration-200 cursor-pointer">
                    {character.origin.name}
                  </p>
                </div>
              </div>
            </section>
          ))
        ) : (
          <div className="col-span-full flex items-center justify-center">
            <p className="text-white text-2xl font-bold">
              No hay resultados que mostrar
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
