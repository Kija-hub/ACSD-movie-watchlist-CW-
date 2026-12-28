import { useState } from 'react';
import './App.css';
import MovieCard from './components/MovieCard';
import { movies } from './data/movies';

function App() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="app">
            <header className="navbar">
                <h1>MovieWatchlist</h1>
                <nav>
                    <a href="#home">Home</a>
                    <a href="#watchlist">My Watchlist</a>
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

                <section className="movies" id="watchlist">
                    <h2>Popular Movies</h2>

                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={searchTerm}
                        onChange={(event) =>
                            setSearchTerm(event.target.value)
                        }
                        className="search-input"
                    />

                    <div className="movie-grid">
                        {filteredMovies.length > 0 ? (
                            filteredMovies.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    movie={movie}
                                />
                            ))
                        ) : (
                            <p className="no-results">
                                No movies found. Try another title!
                            </p>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;