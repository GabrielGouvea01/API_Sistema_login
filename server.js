const express = require('express'); // Importa o framework Express
const cors = require('cors'); // Importa o CORS (permite que outros sites acessem esta API)
const { request } = require('node:http'); 
const { utimesSync } = require('node:fs');
const app = express(); // Essa linha é similar ao app = flask, Inicializa o servidor (o "app")

app.use(cors());
app.use(express.json()); //Diz ao Express para transformar o corpo das requisições, que chegam como texto, em objetos JavaScript automaticamente. Sem isso, você não conseguiria ler o req.body

let historicoSensores = [
    {id:1, temperatura:20, umidade:60, hora:"10:00"},
    {id:2, temperatura:25, umidade:50, hora:"11:00"},
    {id:3, temperatura:30, umidade:40, hora:"12:00"}
];  // O banco de dados foi salvo em um Array na memória RAM. Se reiniciar o servidor, as novas adições serão perdidas.

app.get('/api/dados', (req,res) => {
    res.json(historicoSensores);
});  // Quando alguém acessa http://localhost:3000/api/dados pelo navegador ou no código, o servidor responde com a lista completa de sensores no formato JSON.

app.get('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const dado = historicoSensores.find(s => s.id === id);
    if(!dado){
        return res.status(400).json({mensagem:"ID não encontrado, tente novamente"});
    };
    res.json(dado);
});

app.post('/api/dados', (req,res) => {
    const{temperatura, umidade, hora} = req.body;  // Pega os valores enviados 
    if(!temperatura||umidade||hora){ // Permite apenas o usuario mandar todas as informaçoes
        res.status(400).json({mensagem:"Dados incompletos"});
    }


    let novosDados = {
        id: historicoSensores.length + 1, // Gera um ID simples baseado no tamanho da lista
        temperatura,
        umidade,
        hora
    };

    historicoSensores.push(novosDados); // Adiciona ao array

     res.status(201).json({dados:novosDados, mensagem:"Dados enviados com sucesso"});
}); //Ele responde com o status 201 , que é o código HTTP padrão para indicar que algo foi criado com sucesso.

app.delete('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = historicoSensores.findIndex (s => s.id === id);
    if(index === -1){
        return res.status(400).json({mensagem:"Dado não encontrado, tente de novo"})
    };

    historicoSensores.splice(index,1);

    res.json({mensagem:"Dados removido com sucesso"});
});

app.put('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = historicoSensores.findIndex(s => s.id === id);

    if(index === -1){
        return res.status(404).json({mensagem:"Não é possivel atualizar um dado inexistente"});
    }

    const{temperatura,umidade,hora} = req.body;
    historicoSensores[index] = {id,temperatura,umidade,hora};

    res.json({mensagem:"dados atualizados com sucesso"})

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});  // O servidor tenta usar uma porta definida pelo sistema, útil para quando faz deploy na nuvem ou a porta 3000 por padrão.
