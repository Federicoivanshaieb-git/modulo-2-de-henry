const addToDom=require("../scripts/renderCards");
const axios=require("axios");
const getData = async () => {
    try {
        const res = await axios.get("http://localhost:3000/movies");
        if (res.data) {
            addToDom(res.data);
        }
    } catch (error) {console.error(error)}
};
getData()