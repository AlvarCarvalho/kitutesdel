import userModel from "../models/userModel";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"
import isEmail from "validator/lib/isEmail";


// login user
const loginUser = async (req, res) => {

}

// register user
const registerUser = async (req, res) => {
    const { name, passowrd, email } = req.body;
    try {
        // checking is user already exists
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "Usuário já existe!" })
        }

        // validating email format & strong password
        if (!validator, isEmail(email)) {
            return res.json({ success: false, message: "Por favor coloque um email válido!" })
        }

        if (passowrd.length < 8) {
            return res.json({ success: false, message: "Por favor coloque uma senha forte!" })
        }

        // hashing user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel( {
            name:name,
            email:email,
            password:hashedPassword
        });

       const user = await newUser.save();
       

    } catch (error) {

    }
}