import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/user.routes.js";
import { swaggerDocs } from "./swagger.js";
dotenv.config();
connectDB();
const app = express();
swaggerDocs(app);

app.use(express.json());
app.use(cors());
app.use("/api/users", userRouter);
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
