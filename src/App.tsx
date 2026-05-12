import tracksData from './data/tracks.json';
import type { Track } from './types';
import TracksTable from './components/TracksTable/TracksTable';
import './App.css';

const tracks: Track[] = tracksData;

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Top Tracks</h1>
        <p className="app__subtitle">{tracks.length} tracks · streaming + release data</p>
      </header>

      <main className="app__main">
        <TracksTable tracks={tracks} />
      </main>
    </div>
  );
}

export default App;
