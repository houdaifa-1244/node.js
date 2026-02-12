const { log } = require('console');
const http = require('http');
const port = 8000;

const {sayHelloModule} = require("./helloModuls")

const server = http.createServer((req, res) => {
    const name = "houdaifa";
    const output = sayHelloModule(name)
    res.end(output)




    
});

server.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
});