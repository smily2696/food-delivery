import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import validator from "validator";

//create token
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
};

//login user
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "user not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "invalid credentials" });
        }

        const token = createToken(user._id);

        res.status(200).json({
            success: true,
            token,
            message: "user logged in successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error occurred while logging in user" });
    }
};

//register user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const exists = await userModel.findOne({ email });

        if (exists) {
            return res.json({ success: false, message: "user already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "invalid email" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "password must be at least 8 characters" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });

        const user = await newUser.save();

        const token = createToken(user._id);

        res.status(200).json({
            success: true,
            token,
            message: "user registered successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error occurred while registering user" });
    }
};

export { loginUser, registerUser };