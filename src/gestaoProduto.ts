import {Produto} from "./classes/produto.js";
window.onload = () =>{
    carregarTabela();
       
}

function carregarTabela(){
    const listaProd = Produto.listar();
    const tabela = document.getElementById("tabela-listaProd")as HTMLTableElement;

    
    tabela.innerHTML = `
    <tr>
        <th>Nome</Th>
        <th>Código</th>
        <th>Valor</th>        
        <th colspan="2">Ações</th>
    </tr>
    `;
    listaProd.forEach(prod =>{
        const linha = tabela.insertRow();
        linha.insertCell().textContent = prod.nome;
        linha.insertCell().textContent = prod.codigo;
        linha.insertCell().textContent = `${prod.valor}`;
       

        let btnExcluir = document.createElement("button");
        btnExcluir.textContent = "excluir";
        btnExcluir.addEventListener("click", () => {
            excluirProd(prod.id);
        });

        linha.insertCell().appendChild(btnExcluir)

        let btnAlterar = document.createElement("button");
        btnAlterar.textContent = "Altera";
        btnAlterar.addEventListener("click", () => {
            alterarProd(prod.id)
        });
        linha.insertCell().appendChild(btnAlterar);

    });

}

function excluirProd(id: string){
    if(confirm("Deseja Realmente Excluir este Registro?")){
        Produto.excluir(id);
        carregarTabela();
    }
    
}

function alterarProd(id: string){
    window.location.href = `cadProduto.html?id=${id}`
}