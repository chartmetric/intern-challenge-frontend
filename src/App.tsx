import tracksData from './data/tracks.json';
import type { Track } from './types';
import './App.css';

const tracks: Track[] = tracksData;

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Top Tracks</h1>
        <p className="app__subtitle">
          Build a sortable, searchable table for the {tracks.length} tracks below.
        </p>
      </header>

      <main className="app__main">
        {/*
          TODO: Replace this with your <TracksTable tracks={tracks} /> component.
          The `tracks` array is already typed as Track[]. See src/types.ts.
        */}
        <pre className="app__placeholder">
          {tracks.length} tracks loaded. Open src/App.tsx to start.
        </pre>
      </main>
    </div>
  );
}

export default App;
