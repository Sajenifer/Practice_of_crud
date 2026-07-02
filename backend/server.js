const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const port=3000
const Log=require('../logging/middleware/logmid')
const router=require('./router/comrouter')
const app=express()
app.use(express.json())
app.use(cors())
app.use('/com',router)
mongoose.connect('mongodb://localhost:27017/comdb').then(async()=>{
    await Log("Backend","info","Mongodb","Db connected")
    console.log("Mongo db connected")
}).catch(async (err)=>{
    await Log("Backend","error","Mongodb","Error in connecting db")
    console.log("Db connection error")
})
app.listen(port,async()=>{
    console.log(`server running on port : ${port}`)
    await Log("Backend","info","server","server is connected")
})