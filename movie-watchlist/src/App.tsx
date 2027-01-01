
import { useState } from 'react';
import './App.css';
import MovieCard from './components/MovieCard';
import { movies } from './data/movies';
import type { Movie } from './data/movies';

function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
    const [watchlist, setWatchlist] = useState<Movie[]>([]);

    const genres = Array.from(
        new Set(
            movies.flatMap((movie) =>
                movie.genre.split(',').map((genre) => genre.trim())
            )
        )
    );

    const years = Array.from(
        new Set(movies.map((movie) => movie.year))
    ).sort((a, b) => b - a);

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

    const filteredMovies = movies.filter((movie) => {
        const matchesSearch = movie.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesGenre = selectedGenre === '' ||
            movie.genre.split(',').map((genre) => genre.trim())
                .includes(selectedGenre);

        const matchesYear = selectedYear === '' ||
            movie.year.toString() === selectedYear;

        return matchesSearch && matchesGenre && matchesYear;
    });

    return (
        <div className="app">
            <header className="navbar">
                <h1>MovieWatchlist</h1>
                <nav>
                    <a href="#home">Home</a>
                    <a href="#watchlist">My Watchlist ({watchlist.length})</a>
                </nav>
            </header>

            <main>
                <section className="hero" id="home">
                    <h2>Welcome to MovieWatchlist</h2>
                    <p>
                        Discover movies, organise your favourites,
                        and keep track of what to watch next.
                    </p>
                </section>

                <section className="movies">
                    <h2>Popular Movies</h2>

                    <div className="filter-container">
                        <input
                            type="text"
                            placeholder="Search movies..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                            className="search-input"
                        />

                        <select
                            value={selectedGenre}
                            onChange={(event) =>
                                setSelectedGenre(event.target.value)
                            }
                            className="filter-select"
                        >
                            <option value="">All Genres</option>
                            {genres.map((genre) => (
                                <option key={genre} value={genre}>
                                    {genre}
                                </option>
                            ))}
                        </select>

                        <select
                            value={selectedYear}
                            onChange={(event) =>
                                setSelectedYear(event.target.value)
                            }
                            className="filter-select"
                        >
                            <option value="">All Years</option>
                            {years.map((year) => (
                                <option key={year} value={year.toString()}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="movie-grid">
                        {filteredMovies.length > 0 ? (
                            filteredMovies.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    movie={movie}
                                    onAddToWatchlist={addToWatchlist}
                                />
                            ))
                        ) : (
                            <p className="no-results">
                                No movies found. Try different filters!
                            </p>
                        )}
                    </div>
                </section>

                <section className="movies" id="watchlist">
                    <h2>My Watchlist ({watchlist.length})</h2>

                    <div className="movie-grid">
                        {watchlist.length > 0 ? (
                            watchlist.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    movie={movie}
                                    onAddToWatchlist={addToWatchlist}
                                    onRemoveFromWatchlist={removeFromWatchlist}
                                />
                            ))
                        ) : (
                            <p className="no-results">
                                Your watchlist is empty. Add some movies!
                            </p>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;
