
export interface Movie {
    id: number;
    title: string;
    year: number;
    rating: number;
    genre: string;
    poster: string;
}

export const movies: Movie[] = [
    {
        id: 1,
        title: "Blade Runner",
        year: 1982,
        rating: 8.1,
        genre: "Science Fiction, Thriller",
        poster: "/images/Blade Runner.jpg"
    },
    {
        id: 2,
        title: "Blade Runner 2049",
        year: 2017,
        rating: 8.0,
        genre: "Science Fiction, Drama",
        poster: "/images/Blade Runner 2049.jpg"
    },
    {
        id: 3,
        title: "The Fall Guy",
        year: 2024,
        rating: 6.8,
        genre: "Action",
        poster: "/images/The_Fall_Guy_(2024)_poster.jpg"
    },
    {
        id: 4,
        title: "Barbie",
        year: 2023,
        rating: 6.7,
        genre: "Comedy, Adventure",
        poster: "/images/Barbie movie poster.jpg"
    },
    {
        id: 5,
        title: "The Gray Man",
        year: 2022,
        rating: 6.5,
        genre: "Action, Thriller",
        poster: "/images/The grey man.jpg"
    },
    {
        id: 6,
        title: "The Nice Guys",
        year: 2016,
        rating: 7.4,
        genre: "Crime, Drama",
        poster: "/images/The nice guys.jpg"
    }
];
