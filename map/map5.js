const nomes = ["Ana", "João", "Maria"]; // Array com nomes

// Criamos um novo array de objetos usando 'map'
// Para cada elemento, criamos um objeto com:
// - id: posição do elemento no array (index)
// - nome: valor do elemento
const listaPessoas = nomes.map((elemento, index) => {
    return { id: index, nome: elemento };
});

console.log(listaPessoas);
// Saída: [{id: 0, nome: "Ana"}, {id: 1, nome: "João"}, {id: 2, nome: "Maria"}]
