import { useMemo, useState } from 'react';
import type { CMColumn, CMTableProps, CMTableSortDirection } from './types';
import styles from './CMTable.module.css';

interface SortState {
  accessor: string;
  direction: CMTableSortDirection;
}

function getCellValue<T>(row: T, accessor: keyof T & string): unknown {
  return (row as Record<string, unknown>)[accessor];
}

function compareByType(a: unknown, b: unknown, type: CMColumn<unknown>['type']): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;

  if (type === 'number') {
    return Number(a) - Number(b);
  }
  if (type === 'date') {
    return new Date(a as string).getTime() - new Date(b as string).getTime();
  }
  return String(a).localeCompare(String(b));
}

function CMTable<T>({
  id,
  columns,
  data,
  isLoading,
  initialSortColumn,
  initialSortDirection = 'asc',
  emptyStateText = 'No results',
  onSortChange,
}: CMTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(
    initialSortColumn ? { accessor: initialSortColumn, direction: initialSortDirection } : null,
  );

  const sortedData = useMemo(() => {
    if (!sort) return data;
    const column = columns.find((c) => c.accessor === sort.accessor);
    if (!column) return data;
    const next = [...data];
    next.sort((rowA, rowB) => {
      const a = getCellValue(rowA, column.accessor);
      const b = getCellValue(rowB, column.accessor);
      const diff = compareByType(a, b, column.type);
      return sort.direction === 'asc' ? diff : -diff;
    });
    return next;
  }, [data, columns, sort]);

  const handleHeaderClick = (column: CMColumn<T>) => {
    if (!column.isSortable) return;
    const nextDirection: CMTableSortDirection =
      sort?.accessor === column.accessor && sort.direction === 'asc' ? 'desc' : 'asc';
    const nextSort = { accessor: column.accessor, direction: nextDirection };
    setSort(nextSort);
    onSortChange?.({ column, direction: nextDirection });
  };

  const renderCell = (column: CMColumn<T>, row: T) => {
    const value = getCellValue(row, column.accessor);
    if (column.cellRenderer) return column.cellRenderer({ row, value });
    if (column.valueFormatter) return column.valueFormatter({ row, value });
    return String(value ?? '');
  };

  const showEmpty = !isLoading && data.length === 0;

  return (
    <div className={styles.tableWrapper}>
      <table id={id} className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => {
              const isActive = sort?.accessor === column.accessor;
              const align = column.type === 'number' ? styles.headerCellRight : '';
              return (
                <th
                  key={column.accessor}
                  className={`${styles.headerCell} ${align} ${column.isSortable ? styles.headerSortable : ''}`}
                  style={column.width ? { width: column.width } : undefined}
                  onClick={() => handleHeaderClick(column)}
                  aria-sort={
                    isActive ? (sort?.direction === 'asc' ? 'ascending' : 'descending') : 'none'
                  }
                >
                  <span className={styles.headerLabel}>
                    {column.label}
                    {column.isSortable && (
                      <span
                        className={`${styles.sortIcon} ${isActive ? styles.sortIconActive : ''}`}
                      >
                        {isActive ? (sort?.direction === 'asc' ? '▲' : '▼') : '▲'}
                      </span>
                    )}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <tr>
              <td className={styles.loading} colSpan={columns.length}>
                Loading…
              </td>
            </tr>
          )}
          {showEmpty && (
            <tr>
              <td className={styles.empty} colSpan={columns.length}>
                {emptyStateText}
              </td>
            </tr>
          )}
          {!isLoading &&
            sortedData.map((row, rowIndex) => (
              <tr key={rowIndex} className={styles.row}>
                {columns.map((column) => {
                  const align = column.type === 'number' ? styles.cellRight : '';
                  return (
                    <td
                      key={column.accessor}
                      className={`${styles.cell} ${align}`}
                      style={column.width ? { width: column.width } : undefined}
                    >
                      {renderCell(column, row)}
                    </td>
                  );
                })}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default CMTable;
