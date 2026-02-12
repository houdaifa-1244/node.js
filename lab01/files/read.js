const http = require("http");
const port = 8000;
const fs = require("fs");

const server = http.createServer((req, res) =>{
    // READ FILE
    fs.readFile("file.text","utf-8", (err, data) =>{
        if (err){
            console.log(err);
            
        }else{
            res.end(data)
        }
    })

})

server.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
});