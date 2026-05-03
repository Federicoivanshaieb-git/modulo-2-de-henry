const {getALLMoviesService, createMovieService} = require("../services/moviesServices")

module.exports= {
    getALLMoviesController: async (_req,res) => {
        try {
            const movies=await getALLMoviesService();
            res.status(200).json(movies)
        } catch (error) {
            console.error(error)
            res.status(500).json({
                error:"ocurrio un error",
            });
        }
    },

    createMovieController: async (req,res) => {
        try {
            const {title,year,director,duration,genre,rate,poster}=req.body;

            await createMovieService({title,year,director,duration,genre,rate,poster})
            res.status(201).json({
                message:"La pelicula se creo correctamente"
            })
        } catch (error) {
            onsole.error(error)
            res.status(500).json({
                error:"ocurrio un error",
            });
        }
    },
};