import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import connectDb from './config/db.js'
dotenv.config()
import authRoutes from './routes/auth.route.js'
 

const app = express()


const port = process.env.PORT || 5000

app.use(express.json())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,

}))

app.use(cookieParser())

app.use("/api/auth",authRoutes)
// app.use("/api/user",userRoutes)
// app.use("/api/post",postRoutes)

app.listen(port,()=> {
    connectDb()
    console.log('server started at', port)

})