const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());


app.get('/login', (req, res) => {
    try {
        res.status(200).json({ message: "Página criada!" });
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
});


app.post('/login', (req, res) => {
    try {
        const { usuario, senha} = req.body;

        
        if (usuario === "admin" && senha === "1234") {
            return res.json({ mensagem: 'Login bem-sucedido!' });
        }

        res.status(200).json({
            message: `Olá, ${usuario}!`
        });
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
