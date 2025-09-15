const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.get('/mensagem', (req, res) => {
    try {
        res.status(200).json({ message: "Pagina criada!" });

    } catch (error) {

        console.log(error);
        res.status(500).json(error);
    }
});

app.post('/mensagem', (req, res) => {
    
    try {
        const { dados } = req.body;
        console.log(dados);
        
        res.status(200).json({ message: `Olá, ${dados.nome}! Você tem ${dados.idade} anos e torce para o ${dados.time}!` });

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
});



app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
