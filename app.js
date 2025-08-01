const http = require('http');

const app = http.createServer((req,res) => {
    res.end("server running")
})

app.listen((8080,) => {
    console.log("app is running")
})