import express from "express";
import fs from "fs";
import path from "path";

const app = express();
app.use(express.json());
app.use(express.static("public"));

const caminhoJSON = path.join("data", "clientes.json");

app.post("/api/clientes", (req, res) => {
    const { nome, email, cpf, idade } = req.body;

    if (!nome || nome.length < 3) {
        return res.status(400).json({ error: "Informe o nome completo" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "E-mail inválido" });
    }

    const cpfRegex = /^\d{11}$/;
    if (!cpfRegex.test(cpf)) {
        return res.status(400).json({ error: "CPF inválido" });
    }

    if (idade < 18) {
        return res.status(400).json({ error: "Idade mínima é 18 anos" });
    }

    let clientes = JSON.parse(fs.readFileSync(caminhoJSON));

    clientes.push({ nome, email, cpf, idade });

    fs.writeFileSync(caminhoJSON, JSON.stringify(clientes, null, 2));

    res.json({ message: "Cliente cadastrado com sucesso!" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
