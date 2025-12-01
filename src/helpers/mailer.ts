import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";


export const sendEmail = async({email,emailType,userId}:any)=>{
    try {
        const hashedToken = await bcrypt.hash(userId.toString(),10);

        if(emailType==="VERIFY"){
                await User.findByIdAndUpdate(userId,{
                verifyToken:hashedToken,
                verifyTokenExpiry:Date.now()+3600000
            })
        }else if(emailType==="RESET"){
                await User.findByIdAndUpdate(userId,{
                forgotPasswordToken:hashedToken,
                forgotPasswordExpiry:Date.now()+3600000
            })
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
        var transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: process.env.MAILTRAPUSERNAME,
            pass: process.env.MAILTRAPPASSWORD
        }
        });

        const mailOptions = {
            from:"prathameshwadekar147@gmail.com",
            to:email,
            subject: emailType==="VERIFY"?"Verify your email":"Reset your password",
            html:`<p>
                Click <a href="${process.env.DOMAINS}/verifyemail?token=${hashedToken}">here</a>
                to ${emailType==="VERIFY" ? "Verify your email":"resent your password"}
                or copy and paste the link below in your browser.
                <br>${process.env.DOMAINS}/verifyemail?token=${hashedToken}</br>
            </p>`
        }

        const mailResp = await transport.sendMail(mailOptions);

        return mailResp;
                
    } catch (error:any) {
        throw new Error(error.message);
    }
}   