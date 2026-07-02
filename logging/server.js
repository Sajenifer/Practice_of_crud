const express=require('express')
const router=require('./router/logrouter')
const app=express()
const port=4000

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*')
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    res.header('Access-Control-Allow-Credentials', 'true')
    if (req.method === 'OPTIONS') {
        return res.status(204).end()
    }
    next()
})

app.use(express.json())
app.use('/api/log',router)
app.listen(port,()=>{
    console.log(`server running on port ${port}`)
}).on("error",(err)=>{
    if(err.code=="EADDRINUSE"){
        console.log(`port ${port} already in use`)
        process.exit(1)
    }else{
        console.error("err")
        process.exit(1)
    }
})