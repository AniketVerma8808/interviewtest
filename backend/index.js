const express= require("express")
require("dotenv").config()

const connectDb= require("./db/db")
const app = express()
const loginRoute= require("./controllers/loginControl")
const studentRoute= require("./routes/studentsRoutes")
app.use(express.json())

connectDb()
app.use("/api",loginRoute)
app.use("/api/students", studentRoute);
app.listen(4000,()=>console.log("server runing"))