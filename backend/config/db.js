import mongoose from "mongoose"

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://kuendakitutes:IMeNFmwLFPq9xQi9@cluster0.dvf3rek.mongodb.net/food-del").then(() => console.log("DB Connected, fueeee"));
}