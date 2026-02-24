const http = require('http');
http.createServer((request,response)=>{
    response.write('<h1 style="color:blue">Hellow World</h1>')
    response.end('HELLOW');
}).listen('1000');