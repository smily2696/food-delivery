import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://smily2696:smily1321@cluster0.l6vdeit.mongodb.net/del-food').then(() => console.log("connected to db"));
}