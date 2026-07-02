const Log=require('../../logging/middleware/logmid')
const com=require('../model/commodel')
async function additem(req,res){
    try{
        await Log("Backend","info","controller","additem called")
        const {item}=req.body
        const newitem=new com({item})
        await newitem.save()
        await Log("Backend","info","controller","Successfully item added")
        console.log("Added Item")
        res.send("Added")
    }catch(err){
        await Log("Backend","error","controller","error in additem")
        res.status(500).send(err)
    }
}
async function getitem(req,res){
    try{
        await Log("Backend","info","controller","getitem called")
        const gete=await com.find()
        await Log("Backend","info","controller","item find")
        res.status(200).json(gete)
    }catch(err){
        await Log("Backend","error","controller","error in getitem")
        res.status(500).send(err)
    }
}
module.exports={additem,getitem}