const express = require("express")
const { loginUser, verifyUser } = require("../controller/userController")
 const userRoutes = express.Router()

 userRoutes.post("/create",(req,res)=>{
        res.send({message:"Api working correctly",status:true})
 })

 userRoutes.post("/login",loginUser)
 userRoutes.post("/verify",verifyUser)

 module.exports = userRoutes