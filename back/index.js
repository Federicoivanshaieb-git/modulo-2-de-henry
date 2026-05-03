const dbCon = require("./src/config/dbcon");
const { PORT } = require("./src/config/envs");
const server=require("./src/server")

dbCon().then(()=>{
    server.listen(PORT,()=>{
        console.info(`server up and running on port ${PORT}`);
    });
});

