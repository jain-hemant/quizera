import jwt from "../lib/utils/jwt.js";
import UserModel from "../models/user.model.js";

async function authenticate(request, response, next) {
    try {

        const token = request.cookies.accessToken;
        if (!token) {
            return response.status(401).json({ message: "Unauthorized: No token provided" });
        }

        const decoded = await jwt.verifyToken(true, token);
        if (!decoded) {
            return response.status(401).json({ message: "Unauthorized: Invalid token" });
        }

        const user = await UserModel.findById(decoded.id);
        if (!user) {
            return response.status(401).json({ message: "Unauthorized: User not found" });
        }

        request.user = user;
        next();
    } catch (error) {
        return response.status(401).json({ message: "Unauthorized: Invalid token", error: error.message });
    }
}

export default authenticate;