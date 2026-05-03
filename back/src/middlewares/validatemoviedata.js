const validateMovieData=(req,res,next)=>{
    const {title,year,director,duration,genre,rate,poster}= req.body ;
    if (!title) return res.status(400).json({ error: "title is required" });
    if (!year) return res.status(400).json({ error: "year is required" });
    if (!director) return res.status(400).json({ error: "director is required" });
    if (!duration) return res.status(400).json({ error: "duration is required" });
    if (!genre) return res.status(400).json({ error: "genre is required" });
    if (!rate) return res.status(400).json({ error: "rate is required" });
    if (!poster) return res.status(400).json({ error: "poster is required" });
    next();
}

module.exports=validateMovieData;