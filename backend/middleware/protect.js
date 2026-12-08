import jwt from "jsonwebtoken"
import User from "../models/user.model.js"


const protect =async(req,res,next)=> {

    try{

         const token = req.cookies.token
         if(!token){
            return res.status(401).json({message:"not authorized"})
         }

         const decoded = jwt.verify(token,process.env.JWT_SECRET)

         const user = await User.findById(decoded.userId).select("-password")


         if(!user){
            return res.status(401).json({message:"not authorized"})
         }

         req.user = user

         next()
          

        




    }catch(error){
        return res.status(401).json({message:`protext error ${error}`})


    }
}


export default protect