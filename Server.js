const http =require('node:http');
const server = http.createServer(function(req,res){
    if(req.url === "/GetData"){
        res.end("Data from the server");
    }
  res.end("Hello world!");
});

server.listen(7777);