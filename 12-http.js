//message will be shown at localhost:5000
const http=require('http')
//req-indicates the incoming request
//res
const server=http.createServer((req,res)=>{
if (req.url==='/'){
    res.end(`<h1>Welcome to home page</h1>`)
}
if (req.url==='/about'){
    res.end(`<h1>about</h1>`)
}
if (req.url==='/resource'){
    res.end(`<h1>not found</h1>
        <a href="/">home</a>
        `)
}

})

server.listen(5000)