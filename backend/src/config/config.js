import dotenv from "dotenv";

dotenv.config();

const SECRET_JWT_KEY = process.env.SECRET_JWT_KEY;
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS);
const SESSION_SECRET = process.env.SESSION_SECRET;
const JWT = process.env.jwt;
const PORT = process.env.PORT;

export { SECRET_JWT_KEY, SALT_ROUNDS, SESSION_SECRET, JWT, PORT };
