import dotenv from "dotenv"

dotenv.config()

export const PORT = process.env.PORT
export const MONGO_DB_URI = process.env.MONGO_DB_URI
export const SALT = process.env.SALT 
export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET
export const ACCESS_TOKEN_EXPIRE = process.env.ACCESS_TOKEN_EXPIRE
export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET
export const REFRESH_TOKEN_EXPIRE = process.env.REFRESH_TOKEN_EXPIRE
export const COOKIE_EXPIRE_IN = process.env.COOKIE_EXPIRE_IN