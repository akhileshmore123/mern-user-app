import fs from "fs";
import path from "path";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

connectDB();
const app = express();
const uploadDir = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("Uploads folder created");
}

app.use(cors());
app.use(express.json());
app.use("/api/users",userRoutes);
app.use("/uploads",express.static("uploads"));
app.use("/uploads/",express.static("uploads"));


app.get("/",(req,res)=>{
    res.send("Server is running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
