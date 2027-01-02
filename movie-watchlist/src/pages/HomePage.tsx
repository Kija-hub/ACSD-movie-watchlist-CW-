
import { useState } from 'react';
import MovieCard from '../components/MovieCard';
import type { Movie } from '../data/movies';

interface HomePageProps {
    movies: Movie[];
    onAddToWatchlist: (movie: Movie) => void;
}

function HomePage({ movies, onAddToWatchlist }: HomePageProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');
    const [selectedYear, setSelectedYear] = useState('');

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
        <>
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
                                onAddToWatchlist={onAddToWatchlist}
                            />
                        ))
                    ) : (
                        <p className="no-results">
                            No movies found. Try different filters!
                        </p>
                    )}
                </div>
            </section>
        </>
    );
}

export default HomePage;
