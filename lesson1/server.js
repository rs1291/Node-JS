var http = require('http');

//create a server object :
http.createServer(function (req, res) {
    res.write('This is my first Node.js project');
    res.end();
}).listen(3000);