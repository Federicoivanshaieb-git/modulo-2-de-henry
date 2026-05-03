module.exports = {
    entry :{
        index:"./scripts/index.js",
        sobremi:"./scripts/sobremi.js",
        historia:"./scripts/historia.js",
        movieform:"./scripts/moviesform.js",
        },
    output : {
        filename: "[name].bundle.js",
        path: __dirname + "/public",
    },
};