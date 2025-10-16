const express = require('express')
const connectDB = require('./database/db')
const app = express()

const router = require('./controllers/userRouter')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const dotenv = require('dotenv')

dotenv.config()

connectDB()
app.use(express.json())
app.use(cors({
    origin:["https://ev-motor.netlify.app"],
    credentials:true
}))
app.use(cookieParser())

app.use('/',router)

const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`port is running on ${PORT}`)
})