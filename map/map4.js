const nomes = ["Ana", "João", "Maria"]; // Array com nomes

// Criamos um novo array de objetos usando 'map'
// Cada nome do array original vira um objeto { nome: nome }
const pessoas = nomes.map(e => ({ nome: e }));

console.log(pessoas);
// Saída: [{nome: "Ana"}, {nome: "João"}, {nome: "Maria"}]
