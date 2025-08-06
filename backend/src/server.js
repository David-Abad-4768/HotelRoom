import cors from "cors";
import morgan from "morgan";
import express from "express";
import passport from "passport";
import session from "express-session";
import {
  userRoutes,
  hotelRoutes,
  roomRoutes,
  reservationRoutes,
  authRoutes,
} from "./infrastructure/routes/v1/index.js";
import { whiteList } from "./utils/cors/whiteList.js";
import { SESSION_SECRET, PORT } from "./config/config.js";
import "./application/authentication/passport/passportJwt.js";
import dbConnection from "./infrastructure/database/mongoose.js";
import swaggerDocs from "./config/swagger.js";
import cookieParser from "cookie-parser";

dbConnection();

const app = express();

app.use(cookieParser());

app.use(
  cors({
    origin: whiteList,
    credentials: true,
  }),
);

app.use(morgan("dev"));

app.use(express.json());

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/hotels", hotelRoutes);
app.use("/api/v1/rooms", roomRoutes);
app.use("/api/v1/reservations", reservationRoutes);
app.use("/api/v1/auth", authRoutes);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: true,
    message: err.message || "Internal Server Error",
  });
});

swaggerDocs(app, PORT);

export { app };
