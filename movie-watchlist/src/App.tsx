
import { useState } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import './App.css';

import { movies } from './data/movies';
import type { Movie } from './data/movies';

import HomePage from './pages/HomePage';
import WatchlistPage from './pages/WatchlistPage';

function App() {
    const [watchlist, setWatchlist] = useState<Movie[]>([]);

    function addToWatchlist(movie: Movie) {
        const alreadyAdded = watchlist.some(
            (item) => item.id === movie.id
        );

        if (alreadyAdded) {
            alert(`${movie.title} is already in your watchlist!`);
            return;
        }

        setWatchlist((previousWatchlist) => [
            ...previousWatchlist,
            movie
        ]);

        alert(`${movie.title} added to your watchlist!`);
    }

    function removeFromWatchlist(movie: Movie) {
        setWatchlist((previousWatchlist) =>
            previousWatchlist.filter(
                (item) => item.id !== movie.id
            )
        );

        alert(`${movie.title} removed from your watchlist!`);
    }

    return (
        <div className="app">
            <header className="navbar">
                <h1>MovieWatchlist</h1>

                <nav>
                    <Link to="/">Home</Link>

                    <Link to="/watchlist">
                        My Watchlist ({watchlist.length})
                    </Link>
                </nav>
            </header>

            <main>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <HomePage
                                movies={movies}
                                onAddToWatchlist={addToWatchlist}
                            />
                        }
                    />

                    <Route
                        path="/watchlist"
                        element={
                            <WatchlistPage
                                watchlist={watchlist}
                                onAddToWatchlist={addToWatchlist}
                                onRemoveFromWatchlist={removeFromWatchlist}
                            />
                        }
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;
