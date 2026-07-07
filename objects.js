"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const movies = [
    { title: "Jaws", year: 1975, rating: 10 },
    { title: "Jurassic Park", year: 1993, rating: 10 },
    { title: "Sicario", year: 2015 }
];
function describeMovie(movie) {
    if (movie.rating) {
        return `The Movie ${movie.title} came out in ${movie.year} and was rated ${movie.rating}.`;
    }
    else {
        return `The Movie ${movie.title} came out in ${movie.year}.`;
    }
}
for (const movie of movies) {
    console.log(describeMovie(movie));
}
//# sourceMappingURL=objects.js.map