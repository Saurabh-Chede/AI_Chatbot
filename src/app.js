import express from "express";
import cors from "cors";
import aiRoutes from "./routes/aiRoutes.js";
import testRoutes from './routes/testRoutes.js'

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/ai", aiRoutes);
app.use("/api/test", testRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Shopping Assistant API Running...",
  });
});

export default app;
