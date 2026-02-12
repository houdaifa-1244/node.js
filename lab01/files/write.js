const http = require("http");
const port = 8000;
const fs = require("fs");

const server = http.createServer((req, res) =>{
    // WRITE FILE
    fs.writeFile("file.text","hello houdaifa", err =>{
        if(err){
            console.log(err);
            
        }else{
            console.log("File written seccesusfully");
            
        }
    })

})

server.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
});