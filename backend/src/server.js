import express from "express";
import { connectDB } from "./config/db.js";

import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

import incidentreportRoutes from "./routes/incidentreportRoutes.js";
import positionRoutes from "./routes/positionRoutes.js";
import userRoutes from "./routes/userRoutes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
app.use(rateLimiter);

app.use((res, req, next) => {
  console.log(`Request method: ${req.method} & request URL: ${req.url}`);
  next()
})

app.use("/api/incidentreports", incidentreportRoutes);
app.use("/api/positions", positionRoutes);
app.use("/api/users", userRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
})
