const Movie = require("../models/movieModel");

module.exports= {
    getALLMoviesService : async () =>{
        return await Movie.find();
    },
    createMovieService: async (movie)=>{
        return await Movie.create(movie)
    }
};