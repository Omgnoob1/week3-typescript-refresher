
interface Movie {
    title: string;
    year: number;
    rating?: number;
}

const movies: Movie[] = [
    { title: "Jaws", year: 1975, rating: 10},
    { title: "Jurassic Park", year: 1993, rating: 10},
    { title: "Sicario", year: 2015}
];

function describeMovie(movie: Movie): string {
    if (movie.rating) {
        return `The Movie ${movie.title} came out in ${movie.year} and was rated ${movie.rating}.`;
    }else {
        return `The Movie ${movie.title} came out in ${movie.year}.`;
    }
}

for (const movie of movies) {
    console.log(describeMovie(movie));
}
