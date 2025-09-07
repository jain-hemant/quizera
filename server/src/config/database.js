import mongoose from 'mongoose';
import { MONGO_DB_URI } from "./config.js"

async function connectToDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/quizera")
        console.log("Database Connected Successfully!")
    } catch (error) {
        console.log("Error While Connecting Database.", error)
    }
}

export default connectToDB