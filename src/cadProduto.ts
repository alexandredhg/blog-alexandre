import {Produto} from "./classes/produto.js"

const formCadProduto = document.getElementById("formCadProduto") as HTMLFormElement;
const txtNome = document.getElementById("txtNome") as HTMLInputElement;
const txtCodigo = document.getElementById("txtCodigo") as HTMLInputElement;
const txtValor = document.getElementById("txtValor") as HTMLInputElement;
const divMensagem = document.getElementById("divMensagem") as HTMLDivElement;
const btnSubmit = document.getElementById("btnSubmit") as HTMLButtonElement;
let params = new URLSearchParams(window.location.search);
let id = params.get("id");

window.onload = () => {
    if(id){
        btnSubmit.textContent = "Alterar";
        carregarDadosProd(id);
    }
}


function exibirMenssagem(color: string, msg: string){
   divMensagem.style.color = color;
    divMensagem.textContent = msg
}

formCadProduto.addEventListener("submit", (event) =>{
    event.preventDefault();
    const nome = txtNome.value;
    const codigo = txtCodigo.value;
    const valorString: string = txtValor.value;
    
    const valor: number = parseFloat(valorString) || 0;
if(!id){
    const cont = new Produto(nome, codigo, valor);
    cont.cadastrar();
    exibirMenssagem("green", "Menssagem Enviada com Sucesso!");
}else{
    let prodAlterado = new Produto(nome, codigo, valor);
    prodAlterado.id = id;
    Produto.alterar(prodAlterado);
    exibirMenssagem("Green", "Alteralçao Realizada com Sucesso!");
}   
       

});

function carregarDadosProd(id: string){
    let prod = Produto.buscarProd(id);
    if(prod){
        txtNome.value = prod.nome;
        txtCodigo.value = prod.codigo;
        txtValor.value = `${prod.valor}`;
    }
}