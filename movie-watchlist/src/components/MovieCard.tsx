import type { Movie } from '../data/movies';

interface MovieCardProps {
    movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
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
                <p>IMDB Rating: {movie.rating}/10</p>
                <p>{movie.genre}</p>
            </div>
        </div>
    );
}

export default MovieCard;