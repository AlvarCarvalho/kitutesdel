import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import "dotenv/config.js";
import cartRouter from "./routes/cartRoute.js"


// app config 
const app = express()
const port = 4000

// db connection
connectDB();

// middleware
app.use(express.json())
app.use(cors())

// api endpoint for foodRoute
app.use("/api/food", foodRouter);
app.use("/images", express.static('uploads'))
app.use("/api/user", userRouter)
app.use("/api/cart", cartRouter);

app.get("/", (req, res) => {
    res.send("API Working, fueee");
})

app.listen(port, () => {
    console.log(`fuee, Server Started on http://localhost:${port}`)
})

// mongodb+srv://<db_username>:<db_password>@cluster0.dvf3rek.mongodb.net/