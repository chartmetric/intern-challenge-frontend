import type { ReactNode } from 'react';

export type CMTableSortDirection = 'asc' | 'desc';

export type CMColumnType = 'string' | 'number' | 'date';

export interface CMColumnValueArgs<T> {
  row: T;
  value: unknown;
}

export interface CMColumn<T> {
  /** Property name on the row object. Used as the key into `row` and as the default sort key. */
  accessor: keyof T & string;
  /** Header label shown to the user. */
  label: string;
  /**
   * Used to drive default alignment (left for string/date, right for number) and to pick
   * the default comparator when this column is sorted.
   */
  type: CMColumnType;
  /** When true, the header is clickable and toggles sort direction. Defaults to `false`. */
  isSortable?: boolean;
  /** Optional fixed width in pixels. When omitted, the column flexes. */
  width?: number;
  /** Returns a string used both for rendering and for CSV export. */
  valueFormatter?: (args: CMColumnValueArgs<T>) => string;
  /** Returns a React node for fully custom cell rendering. Takes precedence over valueFormatter. */
  cellRenderer?: (args: CMColumnValueArgs<T>) => ReactNode;
}

export interface CMTableSortChange<T> {
  column: CMColumn<T>;
  direction: CMTableSortDirection;
}

export interface CMTableProps<T> {
  /** Unique id for this table instance — used for accessibility and search bar wiring. */
  id: string;
  columns: CMColumn<T>[];
  data: T[];
  isLoading?: boolean;
  /** Accessor of the column to sort by on first render. */
  initialSortColumn?: string;
  initialSortDirection?: CMTableSortDirection;
  /** Message shown when `data` is empty. */
  emptyStateText?: string;
  /** Called whenever the user clicks a sortable column header. */
  onSortChange?: (change: CMTableSortChange<T>) => void;
}
