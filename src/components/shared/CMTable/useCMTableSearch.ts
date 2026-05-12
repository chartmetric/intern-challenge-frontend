import { useMemo, useState } from 'react';

interface UseCMTableSearchArgs<T> {
  data: T[];
  /** Object keys to search across. Values are coerced to strings and matched case-insensitively. */
  searchableColumns: (keyof T & string)[];
}

interface UseCMTableSearchResult<T> {
  filteredData: T[];
  searchCriteria: string;
  handleSearchCriteria: (next: string) => void;
}

/**
 * Tiny mirror of the design system's `useCMTableSearch`. Filters `data` by checking whether
 * any value at `searchableColumns` contains the search string (case-insensitive).
 */
export function useCMTableSearch<T>({
  data,
  searchableColumns,
}: UseCMTableSearchArgs<T>): UseCMTableSearchResult<T> {
  const [searchCriteria, setSearchCriteria] = useState('');

  const filteredData = useMemo(() => {
    const query = searchCriteria.trim().toLowerCase();
    if (!query) return data;
    return data.filter((row) =>
      searchableColumns.some((key) => {
        const value = (row as Record<string, unknown>)[key];
        return value != null && String(value).toLowerCase().includes(query);
      }),
    );
  }, [data, searchableColumns, searchCriteria]);

  return {
    filteredData,
    searchCriteria,
    handleSearchCriteria: setSearchCriteria,
  };
}
