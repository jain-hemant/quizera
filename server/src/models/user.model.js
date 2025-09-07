import mongoose from "mongoose";
import crypto from "../lib/utils/crypto.js";

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "teacher", "student"], default: "student" }

}, { versionKey: false, timestamps: true });

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }
    this.password = await crypto.encrypt(this.password);
    next();
});

const UserModel = mongoose.model("user", userSchema);

export default UserModel;