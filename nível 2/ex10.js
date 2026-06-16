// Exercício 10 — Lista atualizada
let produtosEx10 = ['Pastel', 'Suco', 'Coxinha', 'Chocolate'];
produtosEx10.push('Pão de Queijo');
produtosEx10.shift();
produtosEx10[1] = 'Esfiha'; // "Coxinha" passou a ser o índice 1 após o shift do "Pastel"
console.log(produtosEx10);
console.log('Quantidade de produtos: ' + produtosEx10.length);
