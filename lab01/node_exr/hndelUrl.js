const { log } = require('console');
const http = require('http');
const port = 8000;
const url = require("url");

const server = http.createServer((req, res) => {

    // URL HANDEL
    const handleUrl = url.parse(req.url,true);
    const {name, age} = handleUrl.query;
    res.end(`<h1>hello ${name} _ ${age}</h1>`);


    
});

server.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
});