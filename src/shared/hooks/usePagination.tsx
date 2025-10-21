import { useState } from "react";

export const usePagination = () => {
  const [page, setPage] = useState(1);
  const handleNextPage = async () => {
    setPage((page) => page + 1);
    console.log(page);
  };

  const handlePreviosPage = () => {
    if (page === 1) return;
    setPage((page) => page - 1);
    console.log(page);
  };

  const resetPagination = () => {
    setPage(1);
  };

  return {
    page,
    handleNextPage,
    handlePreviosPage,
    resetPagination
  };
};
