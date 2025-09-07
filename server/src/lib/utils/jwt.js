import jwt from "jsonwebtoken";
import {
    ACCESS_TOKEN_SECRET,
    ACCESS_TOKEN_EXPIRE,
    REFRESH_TOKEN_SECRET,
    REFRESH_TOKEN_EXPIRE
} from "../../config/config.js";

async function generateToken(isAccessToken = true, payload = {}) {
    try {
        let secret = "";
        let expire = "";
        if (isAccessToken) {
            secret = ACCESS_TOKEN_SECRET;
            expire = ACCESS_TOKEN_EXPIRE;
        } else {
            secret = REFRESH_TOKEN_SECRET;
            expire = REFRESH_TOKEN_EXPIRE;
        }
        const token = await jwt.sign(payload, secret, { expiresIn: expire });
        return token;
    } catch (error) {
        throw error;
    }
}

async function verifyToken(isAccessToken = true, token = "") {
    try {
        let secret = "";
        if (isAccessToken) {
            secret = ACCESS_TOKEN_SECRET;
        } else {
            secret = REFRESH_TOKEN_SECRET;
        }
        const payload = await jwt.verify(token, secret);
        return payload;
    } catch (error) {
        throw error;
    }
}

export default { generateToken, verifyToken };