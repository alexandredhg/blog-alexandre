/*
const formLoginorm = document.getElementById("formLogin") as HTMLFormElement;
const txtSenha = document.getElementById("txtSenha") as HTMLInputElement;
const mostrarSenhaButton = document.getElementById("mostrarSenha") as HTMLInputElement;

mostrarSenhaButton.addEventListener('click', () => {
     
    const senha = txtSenha.value;

    if (senha == 'password') {
    
        mostrarSenhaButton.textContent = 'Ocultar Senha'; // Altera o texto do botão
    } else {
        senha == 'text';
        mostrarSenhaButton.textContent = 'Mostrar Senha'; 
    }

});
*/



const formLogin = document.getElementById("formLogin") as HTMLFormElement;
const txtEmail = document.getElementById("txtEmail") as HTMLInputElement;
const txtSenha = document.getElementById("txtSenha") as HTMLInputElement;
const mensagem = document.getElementById("mensagem") as HTMLDivElement;

formLogin.addEventListener("submit", (event) =>{
   
    event.preventDefault();

    const email = txtEmail.value;
    const senha = txtSenha.value;
    

    /*if(!email || !senha){
        mensagem.style.color ="red";
        mensagem.textContent = "Preencha Todos os Campos Obrigatorios!";
        return;
    }*/

    if(!email){
        mensagem.style.color ="red";
        mensagem.textContent = "O Campo E-mail é Obrigatório!"; 
        return;       
    }
    else if(!senha){
        mensagem.style.color ="Red";
        mensagem.textContent = "O Campo Senha é Obrigatório!";
        return;
    }
    else if(email == "admin@gmail.com" && senha == "12345"){
       mensagem.style.color = "green";
        mensagem.textContent = "Login Realizado com Sucesso!";

        setTimeout(() => {
            window.location.href = "admin.html";
        }, 3000);
    }  
    else{
        mensagem.style.color = "Red";
         mensagem.textContent = "Senha ou E-mail Invalido!";
    }

});

