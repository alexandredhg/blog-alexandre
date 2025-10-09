import {Administrador} from "./classes/administrador.js"

const formCadAdm = document.getElementById("formCadAdm") as HTMLFormElement;
const txtNome = document.getElementById("txtNome") as HTMLInputElement;
const txtEmail = document.getElementById("txtEmail") as HTMLInputElement;
const txtSenha = document.getElementById("txtSenha") as HTMLInputElement;
const divMensagem = document.getElementById("divMensagem") as HTMLDivElement;
const btnSubmit = document.getElementById("btnSubmit") as HTMLButtonElement;
let params = new URLSearchParams(window.location.search);
let id = params.get("id");

window.onload = () => {
    if(id){
        btnSubmit.textContent = "Alterar";
        carregarDadosAdm(id);
    }
}


function exibirMenssagem(color: string, msg: string){
   divMensagem.style.color = color;
    divMensagem.textContent = msg
}

formCadAdm.addEventListener("submit", (event) =>{
    event.preventDefault();
    const nome = txtNome.value;
    const email = txtEmail.value;
    const senha = txtSenha.value;
if(!id){
    const adm = new Administrador(nome, email,senha);
    adm.cadastrar();
    exibirMenssagem("green", "Cadastro Realizado com Sucesso!");
}else{
    let admAlterado = new Administrador(nome, email, senha);
    admAlterado.id = id;
    Administrador.alterar(admAlterado);
    exibirMenssagem("Green", "Alteralçao Realizada com Sucesso!");
}

    

       

});

function carregarDadosAdm(id: string){
    let adm = Administrador.buscarAdm(id);
    if(adm){
        txtNome.value = adm.nome;
        txtEmail.value = adm.email;
        txtSenha.value = adm.senha;
    }
}