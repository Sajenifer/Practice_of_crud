const express=require('express')
const router=express.Router()
router.post('/',(req,res)=>{
    const logdata=req.body
    console.log("Received Log:")
    console.log(logdata)
    res.send("log stored successfully")
})
module.exports = router
