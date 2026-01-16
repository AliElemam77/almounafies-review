import { useState } from "react";

export const useFilters = () => {
      interface FilterOptions {
        continent: string;
        sortBy: string;
        sortOrder: string;
        limit: number;
        page: number;
      }
  const [filters, setFilters] = useState<FilterOptions>({
    continent: "",
    sortBy: "",
    sortOrder: "",
    limit: 10,
    page: 1,
  });

  return { filters, setFilters };
};
