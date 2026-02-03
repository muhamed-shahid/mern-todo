const express = require('express')
const mongoose = require("mongoose")
const cors = require('cors')
require("dotenv").config()

const app= express()

app.use(cors({
    origin:"http://localhost:5173"
}))
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
.then(()=> console.log("Mongo db connected"))
.catch(err => console.log(err)
)


const todoRoutes = require("./routes/todoRoutes")
app.use("/api/todos",todoRoutes)


app.listen(process.env.PORT,()=>{
    console.log("Server running in port",process.env.PORT);
    
})