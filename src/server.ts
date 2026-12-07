import express from "express";
import cors from "cors";
import "dotenv/config";
import livroRoutes from "./routes/livroRoutes";
import { conectarBanco } from "./config/database";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Biblioteca funcionando!");
});

app.use("/livros", livroRoutes);

async function iniciarServidor() {
  await conectarBanco();
  app.listen(process.env.PORT, () => {
    console.log("OK! Porta: " + process.env.PORT);
  });
}

iniciarServidor();
