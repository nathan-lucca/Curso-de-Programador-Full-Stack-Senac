import express from "express";
import cors from "cors";
import produtoRoutes from "./routes/produtoRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import { sequelize } from "./config/database.js";
import session from "express-session";

const app = express();
const PORTA = process.env.DB_PORT || 3000;

app.use(cors()); // libera o front para chamar a API
app.use(express.json()); // permite ler o conteúdo do req.body

// o FRONT-END: arquivos da pasta public conversando com o back
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "chaveSecretaAdmin123", // assina o cookie
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 }, // 1 hora
  }),
);

app.use(usuarioRoutes);
// direcionar todas as rotas de produto para /produtos
app.use("/produtos", produtoRoutes);

try {
  await sequelize.authenticate();
  console.log("MySQL Conectado com sucesso!");
} catch (error) {
  console.error("Erro ao conectar ao MySQL: ", error.message);
}

// ligando nosso servidor
app.listen(PORTA, () => {
  console.log(`Servidor rodando na URL: http://localhost:${PORTA}`);
});
