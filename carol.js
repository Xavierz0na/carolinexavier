const express = require("express"); 
const app = express();              
app.use(express.json());           


let produtos = [
{id: 1, nome: "Batom", preco: 5},
{id: 2, nome: "Sombra", preco: 20},
{id: 3, nome: "Delineador", preco: 17},
{id: 4, nome: "Rimel", preco: 12},
];

let proximoid = 5; 

//listar: qnd chegar um get em / livros
app.get("/produtos", (req, res) => { 
    res.status(200).json(produtos); //responde 200 com todos os livros
});



app.get("/produtos/:id", (req, res) => { 
let id = Number(req.params.id);
let posicao = -1;
for (let i = 0; i < produtos.length; i++){
    if (produtos[i].id === id) {
        posicao = i;
        break;
    }
}
if (posicao !== -1) {
    res.status(200).json(produtos[posicao]);
} else {
    res.status(404).json({mensagem: "produto n encontrado"});
}
});


app.post("/produtos", (req, res) => {
    let novoproduto = {
        id: proximoid,
        nome: req.body.nome,
        preco: req.body.preco
    };
    proximoid++;
    produtos.push(novoproduto);
    res.status(201).json(novoproduto);
});


app.put("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < produtos.length; i++){
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }
    if (posicao !== -1) {
        produtos[posicao].nome = req.body.nome;
        produtos[posicao].preco = req.body.preco;
        res.status(200).json(produtos[posicao]);
    } else {
        res.status(404).json({mensagem: "produto n encontrado"});
    }
});


app.delete("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < produtos.length; i++){
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }
    if (posicao !== -1) {
        produtos.splice(posicao, 1);
        res.status(200).json({ mensagem: "produto removido"});
    } else {
        res.status(404).json({mensagem: "produto n encontrado"});
    }
});




app.listen(3000,() => {
    console.log("API RODANDO EM http://localhost:3000/produtos");
});