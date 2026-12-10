import express from "express"
import cors from "cors"
import { connect } from "mongoose"
import { connectDB } from "./config/db.js"



// app config 
const app = express()
const port = 4000

// db connection
connectDB();

// middleware
app.use(express.json())
app.use(cors())

app.get("/", (req,res) => {
    res.send("API Working, fueee");
})

app.listen(port, () => {
    console.log(`fuee, Server Started on http://localhost:${port}`)
})

// mongodb+srv://<db_username>:<db_password>@cluster0.dvf3rek.mongodb.net/