const movieToHtml =({ title , poster}) =>{
    const container= document.createElement("div")
    const cardTitle= document.createElement("h3")
    const cardPoster= document.createElement("img")
    const cardButton= document.createElement("button")


    cardTitle.innerText=title;
    cardPoster.src=poster;
    cardPoster.alt=title;
    cardButton.innerText="ver mas";

    container.classList.add("movie-container")
    container.append(cardPoster,cardTitle,cardButton)
    return container;
}
const addToDom=(data)=>{
    const peliculasContainer=document.getElementById("peliculasContainer")
    const movieElements= data.map(movieToHtml)
    movieElements.forEach((movieElemen)=>peliculasContainer.appendChild(movieElemen))
}
module.exports=addToDom;