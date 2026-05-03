const {Router}=require("express");
const { getALLMoviesController, createMovieController } = require("../controllers/moviesController");
const validateMovieData = require("../middlewares/validatemoviedata");

const moviesRouter=Router();

moviesRouter.get("/",getALLMoviesController);
moviesRouter.post("/",validateMovieData,createMovieController);

module.exports=moviesRouter;