
const User =  require("../model/user")
const disposableEmailDomains =  require("disposable-email-domains")
const bcrypt =  require("bcrypt")
const { generateOtp,verifyOtp } = require("../utils/otpService")
const jsonwebtoken =  require("jsonwebtoken")
 require("dotenv").config
const sendEmail = require("../utils/emailService")

const loginUser = async (req,res) => {

    try {

        const {email,password} = req.body

        if(!email || !password){
            res.status(404).send({message:"Email & Password are required"})
            return
        }
        if(typeof email !=="string"  || typeof password !=="string"){
            res.status(400).send({message:"Invalid Email or Password"})
            return
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if(!emailRegex.test(email)){
           res.status(400).send({message:"Invalid Email Format"})
            return
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if(!passwordRegex.test(password)){
           res.status(400).send({message:"Invalid Credentials"})
            return
        }

        const domains  = email.split("@")[1]
        if(disposableEmailDomains.includes(domains)){
            res.send({message:"Spam Email Found. Invalid Email"})
            return
        }

        const updatedEmail = email.trim().toLowerCase()

        const existingUser = await User.findOne({email:updatedEmail})
        if (existingUser) {

    if (!existingUser.password) {
        return res.status(400).send({
            message: "You have logged in using Google account"
        });
    }

    const isMatched = await bcrypt.compare(password, existingUser.password);
    if (!isMatched) {
        return res.status(400).send({ message: "Invalid Credentials" });
    }

    if (!existingUser.verified) {
        const otp = generateOtp(updatedEmail);
        await sendEmail(res, 200, updatedEmail, otp);
        return; 
    }

    if (!existingUser.service) {
        return res.status(400).send({
            message: "Your account has been disabled. Contact support"
        });
    }

    return res.status(200).send({ message: "Login Successfully" });
}

           const salt = await bcrypt.genSalt(10)
          const hashedPassword =  await bcrypt.hash(password,salt)

         const result = await User.create({email:updatedEmail,password:hashedPassword})
        //  res.status(201).send({message:"Account Created Successfully",data:result})

        //   const otp = generateOtp(updatedEmail)

        //      await sendEmail(res,200,updatedEmail,otp)
        //      return

        const payload ={
            email:existingUser.email,
            id:existingUser._id
        }

             const token = jsonwebtoken.sign(payload,process.env.SECRET_KEY)
             res.status(200).send({message:"login Successfully",data:{token}})
             return
    
    } catch (error) {

        res.send({message:"Internal Server Error",error})
        
    }

}

const verifyUser = async(req,res) => {
    try {

        const {email,otp} = req.body

        if(!email || typeof email !=="string"){
            res.status(400).send({message:"Invalid or Missing Email"})
            return
        }
        if(!otp || typeof otp !=="string"){
            res.status(400).send({message:"Invalid or Missing Otp"})
            return
        }
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if(!emailRegex.test(email)){
            res.status(400).send({message:"Invalid Email Format"})
            return
          }

          const otpRegex = /^\d{6}$/;
          if(!otpRegex.test(otp)){
            res.status(400).send({message:"Invalid Otp Format"})
            return
          }

          const updatedEmail = email?.trim()?.toLowerCase()
          const domains =  updatedEmail.split("@")[1]
          if(disposableEmailDomains.includes(domains)){
            res.status(400).send({message:"Spam Email Found invalid Email"})
            return
          }

          const existingUser = await User.findOne({email:updatedEmail}).select("-password")
          if(!existingUser){
            res.status(400).send({message:"User not found in database!"})
            return
          }
          if(existingUser.verified){
                res.status(200).send({message:"User is already verified"})
                return
          }
          if(!existingUser.service){
            res.status(400).send({message:"Your Service has been disabled due to some reasons. Contact website Support"})
            return
          }
          const result =  verifyOtp(updatedEmail,otp)
          if(!result.status){
            res.status(400).send({message:result.message})
            result
          }

         await User.updateOne({_id:existingUser._id},{$set:{verified:true}})
           const payload ={
            email:existingUser.email,
            id:existingUser._id
        }
        const token = jsonwebtoken.sign(payload,process.env.SECRET_KEY)
        res.status(200).send({message:result.message,data:{token}})
        return
          
    } catch (error) {
        res.status(500).send({message:"Internal Server Error",error})
    }

}
module.exports = {loginUser,verifyUser}