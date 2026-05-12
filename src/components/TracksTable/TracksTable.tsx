import { useMemo } from 'react';
import type { Track } from '../../types';
import { CMTable } from '../shared/CMTable';
import type { CMColumn } from '../shared/CMTable';
// TODO (3): import these to wire up the search bar.
// import { CMTableSearchBar, useCMTableSearch } from '../shared/CMTable';

// TODO (4): import these once you start populating column valueFormatters.
// import { formatReleaseDate, formatStreams } from './utils';

import styles from './TracksTable.module.css';

interface Props {
  tracks: Track[];
}

function TracksTable({ tracks }: Props) {
  // TODO (1): Wire up search.
  //
  // Use the `useCMTableSearch` hook to filter `tracks` by track name and artist.
  // It returns `filteredData`, `searchCriteria`, and `handleSearchCriteria`.
  // Pass `filteredData` to <CMTable data={...} /> below.
  //
  // Example:
  //   const { filteredData, searchCriteria, handleSearchCriteria } = useCMTableSearch<Track>({
  //     data: tracks,
  //     searchableColumns: [/* which fields? */],
  //   });

  // TODO (2): Define the columns.
  //
  // You need 5 columns in this order: Track, Artist, ISRC, Spotify streams, Release date.
  // At least 3 of them must be sortable (track name, streams, release date).
  // Use `valueFormatter` on streams + release date so the rendered text is human-readable.
  // Make sure each column has the right `type` ('string' | 'number' | 'date') — this controls
  // alignment and the default sort comparator inside CMTable.
  //
  // The first column is filled in as a worked example. Add the remaining 4.
  const columns: CMColumn<Track>[] = useMemo(
    () => [
      {
        accessor: 'trackName',
        label: 'Track',
        type: 'string',
        isSortable: true,
      },
      // TODO: Artist (string, sortable optional)
      // TODO: ISRC (string)
      // TODO: Spotify streams (number, sortable, valueFormatter: formatStreams)
      // TODO: Release date (date, sortable, valueFormatter: formatReleaseDate)
    ],
    [],
  );

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div />
        <div className={styles.toolbarRight}>
          {/*
            TODO (3): Render <CMTableSearchBar /> here once the hook is wired up.

            <CMTableSearchBar
              id="tracks-table"
              value={searchCriteria}
              onChange={handleSearchCriteria}
              placeholder="Search tracks or artists"
            />
          */}
        </div>
      </div>

      <CMTable<Track>
        id="tracks-table"
        columns={columns}
        // TODO (1, cont.): pass `filteredData` here once search is wired up.
        data={tracks}
        initialSortColumn="spotifyStreams"
        initialSortDirection="desc"
        emptyStateText="No tracks match your search."
      />
    </div>
  );
}

export default TracksTable;
