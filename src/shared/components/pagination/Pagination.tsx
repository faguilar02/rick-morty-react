interface Props {
  page: number;
  onNextPage: () => void;
  onPrevPage: () => void;
  totalPages: number;
}

export const Pagination = ({
  totalPages,
  page,
  onNextPage,
  onPrevPage,
}: Props) => {
  return (
    <div className="flex items-center gap-4 py-4">
      {page !== 1 && (
        <button
          className="px-6 py-2 bg-black border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
          onClick={onPrevPage}
        >
          Anterior
        </button>
      )}

      {totalPages > 0 && (
        <span className="text-white font-bold text-lg px-4">Página {page}</span>
      )}

      {totalPages > page && (
        <button
          className="px-6 py-2 bg-black border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
          onClick={onNextPage}
        >
          Siguiente
        </button>
      )}
    </div>
  );
};
