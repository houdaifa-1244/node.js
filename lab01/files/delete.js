const http = require("http");
const port = 8000;
const fs = require("fs");

const server = http.createServer((req, res) =>{
    // DELETE FILE
    fs.unlink("file.text", err =>{
        if(err){
            console.log(err)
        }else{
            console.log("File delete seccesusfully")
        }
    })

})

server.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
});