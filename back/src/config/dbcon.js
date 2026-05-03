const mongoose=require("mongoose");
const { DB_URI } = require("./envs");

const dbCon= async () => {
    await mongoose.connect(DB_URI);
}

module.exports=dbCon;