const axios=require("axios");

const genres =["Acción","Aventura","Comedia","Drama","Ciencia Ficción"];

const genreCheckboxes=document.getElementById("genreCheckboxes");
let selectedGenres = [];

const handleCheckboxChange=(event) => {
    if(event.target.checked){
        selectedGenres.push(event.target.value)
    }
    else {
    selectedGenres=selectedGenres.filter((item)=> item != event.target.value);
    }
};

genres.forEach((genre)=>{
    const genreContainer= document.createElement("div");

    const checkbox= document.createElement("input");
    checkbox.type="checkbox";
    checkbox.value= genre;
    checkbox.id= `genre-${genre.toLowerCase()}`;

    const label= document.createElement("label");
    label.textContent=genre;

    checkbox.addEventListener("change",handleCheckboxChange)
    genreContainer.append(checkbox,label);
    genreCheckboxes.append(genreContainer);
});

const movieForm=document.getElementById("movieForm");
movieForm.addEventListener("submit",async (event)=>{
    event.preventDefault();

    if(selectedGenres.length==0){
        alert("Tenes que seleccionar al menos un genero")
        return;
    }
    const formData=new FormData(event.target)
    const data=Object.fromEntries(formData);
    const requestData={...data,genre:selectedGenres};
    try {
        const response= await axios.post("http://localhost:3000/movies",requestData);
        alert(response.data.message)
        movieForm.reset();
        selectedGenres.length=0;
    } catch (error) {
        console.error(error);
        alert("Ocurrio un error, intentelo de nuevo mas tarde")
    }
});

const movieFormClearButton=document.getElementById("movieFormClearButton")
movieFormClearButton.addEventListener("click", () => {
    movieForm.reset();
    selectedGenres.length=0;
});