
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
        poster: "https://example.com/poster1.jpg"
    },
    {
        id: 2,
        title: "Blade Runner 2049",
        year: 2017,
        rating: 8.0,
        genre: "Science Fiction, Drama",
        poster: "https://example.com/poster2.jpg"
    },
    {
        id: 3,
        title: "The Fall Guy",
        year: 2024,
        rating: 6.8,
        genre: "Action",
        poster: "https://example.com/poster3.jpg"
    },
    {
        id: 4,
        title: "Barbie",
        year: 2023,
        rating: 6.7,
        genre: "Comedy, Adventure",
        poster: "https://example.com/poster4.jpg"
    },
    {
        id: 5,
        title: "The Gray Man",
        year: 2022,
        rating: 6.5,
        genre: "Action, Thriller",
        poster: "https://example.com/poster5.jpg"
    },
    {
        id: 6,
        title: "The Nice Guys",
        year: 2016,
        rating: 7.4,
        genre: "Crime, Drama",
        poster: "https://example.com/poster6.jpg"
    }
];
