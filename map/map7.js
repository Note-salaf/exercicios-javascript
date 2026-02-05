const tarefas = ["Estudar", "Trabalhar", "Descansar"]; // Array com tarefas

// Criamos um novo array de objetos usando 'map'
// Cada tarefa vira um objeto com:
// - id: posição da tarefa no array (index)
// - label: string personalizada concatenando 'Tarefa: ' + nome da tarefa
const listaObjetos = tarefas.map((elemento, index) => ({
    id: index,
    label: 'Tarefa: ' + elemento
}));

console.log(listaObjetos);
// Saída: [
//   {id: 0, label: "Tarefa: Estudar"},
//   {id: 1, label: "Tarefa: Trabalhar"},
//   {id: 2, label: "Tarefa: Descansar"}
// ]
