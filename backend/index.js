import express from "express";
import userRoutes from "./routes/routes.js";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cors()); // Liberar CORS para tudo
app.use("/api", userRoutes);

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));