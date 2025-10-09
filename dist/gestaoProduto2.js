import { Produto } from "./classes/produto2.js";
window.onload = () => {
    carregarTabela();
};
function carregarTabela() {
    const listaProduto = Produto.listar();
    const tabela = document.getElementById("tabela-listaProduto");
    tabela.innerHTML = `
    <tr>
        <th>Nome</Th>
        <th>Código</th>
        <th>Valor</th>        
        <th>Ações</th>
    </tr>
    `;
    listaProduto.forEach(produto => {
        const linha = tabela.insertRow();
        linha.insertCell().textContent = produto.nome;
        linha.insertCell().textContent = String(produto.codigo);
        linha.insertCell().textContent = `${produto.valor}`;
        let btnExcluir = document.createElement("button");
        btnExcluir.textContent = "excluir";
        btnExcluir.addEventListener("click", () => {
            excluirProduto(produto.id);
        });
        linha.insertCell().appendChild(btnExcluir);
    });
}
function excluirProduto(id) {
    Produto.excluir(id);
    carregarTabela();
}
//# sourceMappingURL=gestaoProduto2.js.map