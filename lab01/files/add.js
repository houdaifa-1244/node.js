const http = require("http");
const port = 8000;
const fs = require("fs");

const server = http.createServer((req, res) =>{
    // ADD FILE
    fs.appendFile("file.text","\n add text in file", err =>{
        if(err){
            console.log(err);
            
        }else{
            console.log("File add seccesusfully");
            
        }
    })

})

server.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
});