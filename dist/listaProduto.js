import { Produto } from "./classes/produto.js";
window.onload = () => {
    const listaProduto = Produto.listar();
    const tabela = document.getElementById("tabela-listaProduto");
    tabela.innerHTML = `
    <tr>
        <th>Nome</Th>
        <th>Codigo</th>
        <th>Valor</th>
    </tr>
    `;
    listaProduto.forEach(produto => {
        const linha = tabela.insertRow();
        linha.insertCell().textContent = produto.nome;
        linha.insertCell().textContent = String(produto.codigo);
        linha.insertCell().textContent = `${produto.valor}`;
    });
};
//# sourceMappingURL=listaProduto.js.map