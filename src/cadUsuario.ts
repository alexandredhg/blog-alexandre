const formCadUsuario = document.getElementById("formCadUsuario") as HTMLFormElement;
const txtNome = document.getElementById("txtNome") as HTMLInputElement;
const txtEmail = document.getElementById("txtEmail") as HTMLInputElement;
const txtSenha = document.getElementById("txtSenha") as HTMLInputElement;
const txtConfSenha = document.getElementById("txtConfSenha") as HTMLInputElement;
const divMensagem = document.getElementById("divMensagem") as HTMLDivElement;

function exibirMenssagem(color: string, msg: string){
   divMensagem.style.color = color;
    divMensagem.textContent = msg
}

function validarSenha(senha: string, confSenha: string){
    
    if(senha != confSenha){
        exibirMenssagem("red", "AS Senhas Informadas Precisam ser Iguais!");
        return false;
    }
    if(senha.length < 6){
            exibirMenssagem("red", "AS Senhas Devem ter no Minimo 6 Caracteres!");
        return false; 
    }
    if(senha.length > 8){
        exibirMenssagem("red", "AS Senhas Devem ter no Mpaximo 8 Caracteres!")
        return false;
    }
    return true;    
}



formCadUsuario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = txtNome.value;
    const email = txtEmail.value;
    const senha = txtSenha.value;
    const confSenha = txtConfSenha.value;

    if(!nome){
        exibirMenssagem("red", "O Campo Nome Completo Deve ser Prenchido!");
                return;
    }
    else if(!email){
        exibirMenssagem("red", "O Campo E-mail Deve ser Prenchido!");
        return;
    }
    else if(!senha){
        exibirMenssagem("red", "O Campo Senha Deve ser Prenchido!"); 
        return;
    }
    else if(!confSenha){
        exibirMenssagem("red", "O Campo Confirmar Senha Deve ser Prenchido!");
        return;
    }
    else if(!validarSenha(senha, confSenha)){
        return;
    }

    else{
         exibirMenssagem("green", "O Cadastro Realizado con Sucesso!");
    }
   
    
        
});
