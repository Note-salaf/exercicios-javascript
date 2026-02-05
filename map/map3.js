const numeros = [1, 2, 3]; // Array com números

// Criamos um novo array de objetos usando 'map'
// Cada número do array original vira um objeto { valor: número }
const listaObjetos = numeros.map((e) => ({ valor: e }));

console.log(listaObjetos); 
// Saída: [{valor: 1}, {valor: 2}, {valor: 3}]
