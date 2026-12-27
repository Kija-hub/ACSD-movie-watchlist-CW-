
import './App.css';
import MovieCard from './components/MovieCard';
import { movies } from './data/movies';

function App() {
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
                    <h2>Welcome to the MovieWatchlist</h2>
                    <p>
                        Discover movies, organise your favourites,
                        and keep track of what to watch next.
                    </p>
                </section>

                <section className="movies" id="watchlist">
                    <h2>Popular Movies</h2>

                    <div className="movie-grid">
                        {movies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;
