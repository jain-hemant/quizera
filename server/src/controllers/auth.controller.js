import UserModel from "../models/user.model.js";
import crypto from "../lib/utils/crypto.js";
import cookie from "../lib/utils/cookieSetup.js";
import jwt from "../lib/utils/jwt.js";
import { COOKIE_EXPIRE_IN } from "../config/config.js";

async function register(request, response, next) {
    console.log(typeof crypto)
    try {
        // console.log(request.body)
        const { name, email, password } = request.body;
        if (!name || !email || !password) throw new Error("Name, Email And Password is Required!");

        const user = await UserModel.findOne({ email });
        if (user) throw new Error("User Already Exist!");

        const newUser = await UserModel.create({ name, email, password });
        if (!newUser) throw new Error("Error While Creating User!");

        return response.status(201).json({ message: "User Created Successfully!", data: newUser });

    } catch (error) {
        return next(error);
    }
}

async function login(request, response, next) {
    console.log("auth controller")
    try {
        const { email, password } = request.body;
        if (!email || !password) throw new Error("Email And Password is Required!");
        const user = await UserModel.findOne({ email });
        if (!user) throw new Error("User Not Exist!");

        const checkPass = await crypto.decrypt(password, user.password);
        if (!checkPass) throw new Error("Invalid Password");

        const payload = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        const accessToken = await jwt.generateToken(true, payload);
        const refreshToken = await jwt.generateToken(false, payload);
        if (!accessToken || !refreshToken) throw new Error("Error While Generating Token!");''

        cookie.setCookie(response, "accessToken", accessToken, COOKIE_EXPIRE_IN);
        cookie.setCookie(response, "refreshToken", refreshToken, COOKIE_EXPIRE_IN);

        return response.status(200).json({ message: "User Login Successfully!", data: payload });
    } catch (error) {
        return next(error);
    }
}

async function logout(request, response, next) {
    try {
        cookie.clearCookie(response);
        return response.status(200).json({ message: "User Logout Successfully!" });
    } catch (error) {
        return next(error);
    }
}

export default { register, login, logout };