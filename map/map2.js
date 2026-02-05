// Criamos um array chamado 'numeros' com alguns valores numéricos
const numeros = [1, 2, 3, 4, 5];

// Criamos uma string que será usada para concatenar com cada número
const texto = 'Número';

// Usamos o método 'map' para criar um novo array 'valores'
// Cada elemento 'e' do array original é concatenado com a string 'texto'
// Resultado: ['Número 1', 'Número 2', ...]
const valores = numeros.map((e) => texto + ' ' + e);

// Mostramos o novo array no console
console.log(valores); // Saída: ['Número 1', 'Número 2', 'Número 3', 'Número 4', 'Número 5']
