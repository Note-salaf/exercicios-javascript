const numeros = [1, 2, 3, 4, 5, 6]; // Array com números

// Primeiro usamos 'filter' para pegar apenas os números pares
// Depois usamos 'map' para transformar cada número par em um objeto { valor: número }
const objetosPares = numeros
    .filter((num) => num % 2 === 0) // filtra números pares
    .map(num => ({ valor: num }));  // cria objetos com a propriedade 'valor'

console.log(objetosPares);
// Saída: [{valor: 2}, {valor: 4}, {valor: 6}]
