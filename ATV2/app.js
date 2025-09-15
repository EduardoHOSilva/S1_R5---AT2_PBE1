const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.get('/soma', (req, res) => {
    try {
        res.status(200).json({ message: "Pagina criada!" });

    } catch (error) {
        
        console.log(error);
        res.status(500).json(error);
    }
});



app.post('/soma', (req, res) => {
    
    try {
        const { soma } = req.body;
        console.log(soma);
        
        res.status(200).json({ message: `A soma deu: ${soma.numUm + soma.numDois + soma.numTres }!` });

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});