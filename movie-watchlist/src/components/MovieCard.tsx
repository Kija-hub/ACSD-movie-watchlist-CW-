
import type { Movie } from '../data/movies';

interface MovieCardProps {
    movie: Movie;
    onAddToWatchlist: (movie: Movie) => void;
    onRemoveFromWatchlist?: (movie: Movie) => void;
}

function MovieCard({
    movie,
    onAddToWatchlist,
    onRemoveFromWatchlist
}: MovieCardProps) {
    return (
        <div className="movie-card">
            <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                className="movie-poster"
            />

            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.year}</p>
                <p>⭐ {movie.rating}/10</p>
                <p>{movie.genre}</p>

                {onRemoveFromWatchlist ? (
                    <button
                        onClick={() => onRemoveFromWatchlist(movie)}
                    >
                        Remove from Watchlist
                    </button>
                ) : (
                    <button
                        onClick={() => onAddToWatchlist(movie)}
                    >
                        Add to Watchlist
                    </button>
                )}
            </div>
        </div>
    );
}

export default MovieCard;
