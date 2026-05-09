import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import authRouter from "./routes/auth.routes.js"   // ✅ correct
import userRouter from "./routes/user.routes.js"
import geminiResponse from "./gemini.js"
dotenv.config()

const app = express()
app.use(cors({
    origin:"https://virtual-assistant-frontend-s7mj.onrender.com",
    credentials:true
}))
//listen server
const port =process.env.PORT || 5000 

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)

// app.get("/",async (req,res)=>{
//     let prompt = req.query.prompt
//     let data = await geminiResponse(prompt)
//     res.json(data)
// })

app.get("/", async (req, res) => {
    let prompt = req.query.prompt

    let data = await geminiResponse(prompt)

    res.send(`<h1>${data}</h1>`)
})
//make a server


app.listen(port,()=>{
    connectDb()
    console.log("Server has started and running on port"+" "+port)
})

