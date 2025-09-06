import express from "express";
import cors from "cors"
import connectDB from "./config/db.js";
import configurationRoutes from "./routes/configuration.routes.js";
import errorHandler from "./middlewares/errorHandler.js";
import setupMiddleware from "./utils/logger.js"
import dotenv from "dotenv";


dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
setupMiddleware(app);

// routes
app.use("/api/configurations", configurationRoutes);

// error
app.use(errorHandler);

connectDB();

export default app;