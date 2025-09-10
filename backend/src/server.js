import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import {connectDB} from "./config/db.js";
import noteRoutes from "./routes/noteRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({
    origin:"http://localhost:5173",
}));
app.use(express.json());
app.use(rateLimiter)


app.use("/api/notes", noteRoutes);

connectDB();
app.listen(PORT, () => {
    console.log("Server started at PORT:",PORT);
});

