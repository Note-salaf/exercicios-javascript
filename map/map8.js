const produtos = ["Arroz", "Feijão", "Macarrão"]; // Array com nomes de produtos

// Criamos um novo array de objetos usando 'map'
// Cada produto vira um objeto com:
// - id: posição do produto no array (index)
// - text: string personalizada concatenando 'Produto: ' + nome do produto
const listaProdutos = produtos.map((item, index) => ({
    id: index,
    text: 'Produto: ' + item
}));

console.log(listaProdutos);
// Saída: [
//   {id: 0, text: "Produto: Arroz"},
//   {id: 1, text: "Produto: Feijão"},
//   {id: 2, text: "Produto: Macarrão"}
// ]
