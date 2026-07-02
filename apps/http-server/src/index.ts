import "dotenv/config";
import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js"
import roomRouter from "./routes/room.js"
const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.json({
    message: "HTTP Server running",
  });
});

app.use("/auth",authRouter);
app.use("/room",roomRouter);


const PORT = 3001;

app.listen(PORT, () => {
  console.log(`HTTP Server running on http://localhost:${PORT}`);
});

