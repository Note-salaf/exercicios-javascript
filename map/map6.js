const tarefas = ["Estudar", "Trabalhar", "Descansar"]; // Array com tarefas

// Criamos um novo array de objetos usando 'map'
// Cada tarefa vira um objeto com:
// - id: posição da tarefa no array (index)
// - text: nome da tarefa
// Usamos a sintaxe curta de arrow function para retornar o objeto diretamente
const listaOrganizadaTarefas = tarefas.map((text, index) => ({
  id: index,
  text
}));

console.log(listaOrganizadaTarefas);
// Saída: [{id: 0, text: "Estudar"}, {id: 1, text: "Trabalhar"}, {id: 2, text: "Descansar"}]
