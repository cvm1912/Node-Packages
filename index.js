const http = require("http");
const server = http.createServer((req, res)=>{
    if(req.url === "/" && req.method === "GET"){
        console.log("hello world");
        console.log("see the url", req.url);
        console.log("see the method", req.method);
    }   
    res.end("Hello from Response");
})

server.listen(8000, ()=>{
    console.log("Server started");
})