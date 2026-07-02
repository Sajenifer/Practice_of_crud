const express=require('express')
const router=express.Router()
const {additem,getitem}=require('../controller/comcontroller')

router.post('/add',additem)
router.get('/get',getitem)

module.exports=router