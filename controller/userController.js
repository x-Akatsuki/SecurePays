const User = require("../model/user")

const loginUser = async(req,res) => {
    try {
        const {email,password} = req.body
        if(!email || !password){
            res.send({message:"Email and Password are required"})
            return
        }
        if(typeof email !== "string" || typeof password !== "string"){
            res.send({message:"Invalid Email or Password"})
            return
        }
        const existingUser = await User.findOne({email})
        if(existingUser){
            res.send({message:"User with this email already exists"})   
            return
        }
        const result = await User.create({email,password})
        res.send({message:"User created successfully",data:result});
    } catch (error) {
        res.send({message:"Internal Server Error",error})
    }    
}
const verifyUser = (req,res) => {

}
module.exports = {loginUser,verifyUser}