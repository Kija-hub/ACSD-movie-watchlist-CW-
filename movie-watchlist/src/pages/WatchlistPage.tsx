
import MovieCard from '../components/MovieCard';
import type { Movie } from '../data/movies';

interface WatchlistPageProps {
    watchlist: Movie[];
    onAddToWatchlist: (movie: Movie) => void;
    onRemoveFromWatchlist: (movie: Movie) => void;
}

function WatchlistPage({
    watchlist,
    onAddToWatchlist,
    onRemoveFromWatchlist
}: WatchlistPageProps) {
    return (
        <section className="movies">
            <h2>My Watchlist ({watchlist.length})</h2>

            <div className="movie-grid">
                {watchlist.length > 0 ? (
                    watchlist.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            onAddToWatchlist={onAddToWatchlist}
                            onRemoveFromWatchlist={onRemoveFromWatchlist}
                        />
                    ))
                ) : (
                    <p className="no-results">
                        Your watchlist is empty. Add some movies!
                    </p>
                )}
            </div>
        </section>
    );
}

export default WatchlistPage;
