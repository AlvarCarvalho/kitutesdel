import express from "express"
import cors from "cors"
import { connect } from "mongoose"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"



// app config 
const app = express()
const port = 4000

// db connection
connectDB();

// api endpoint for foodRoute
app.use("/api/food", foodRouter);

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