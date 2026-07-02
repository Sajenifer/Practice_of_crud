const mongoose=require('mongoose')
const cschema=new mongoose.Schema({
    item:String
})
const com=mongoose.model('com',cschema)
module.exports=com
