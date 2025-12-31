const  nodemailer = require('nodemailer');
const {deleteOtp} = require("./otpService")
require("dotenv").config()

const  transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_SERVICE_EMAIL,
    pass: process.env.EMAIL_SERVICE_PASSWORD
  }
});

 const sendEmail = async(res,statusCode,email,otp)=>{

    try {

    const mailOptions = {
  from: process.env.EMAIL_SERVICE_EMAIL,
  to: email,
  subject: 'Sending Email using Node.js',
  text: 'Your One Time Password (OTP) :'+otp
};

  const info =  await transporter.sendMail(mailOptions)
    console.log('Email sent: ' + info);

   res.status(statusCode).send({message:"Otp sent to your email!"})
  

        
    } catch (error) {
          if(otp) deleteOtp(email)
        res.status(502).send({message:"Service Unavailable. Otp not sent!"})
        
    }
    
  }
  module.exports = sendEmail