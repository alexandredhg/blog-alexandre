const formCadUsuario = document.getElementById("formCadUsuario") as HTMLFormElement;
const txtNome = document.getElementById("txtNome") as HTMLInputElement;
const txtEmail = document.getElementById("txtEmail") as HTMLInputElement;
const txtSenha = document.getElementById("txtSenha") as HTMLInputElement;

const toggleSenhaBtn = document.getElementById('toggleSenha') as HTMLButtonElement;


const txtConfSenha = document.getElementById("txtConfSenha") as HTMLInputElement;
const toggleConfSenhaBtn = document.getElementById('toggleConfSenha') as HTMLButtonElement;



//const togglePasswordButton = document.getElementById('togglePassword') as HTMLButtonElement;
const divMensagem = document.getElementById("divMensagem") as HTMLDivElement;

toggleSenhaBtn.addEventListener('click', (mostrar) => {
    // Alterna o tipo do campo de senha
    const type = txtSenha.getAttribute('type') === 'password' ? 'text' : 'password';
    txtSenha.setAttribute('type', type);

    // Altera o texto do botão para refletir a nova ação
    toggleSenhaBtn.textContent = type === 'password' ? 'Mostrar' : 'Ocultar';
});

toggleConfSenhaBtn.addEventListener('click', (mostrar) => {
    // Alterna o tipo do campo de senha
    const type = txtConfSenha.getAttribute('type') === 'password' ? 'text' : 'password';
    txtConfSenha.setAttribute('type', type);

    // Altera o texto do botão para refletir a nova ação
    toggleConfSenhaBtn.textContent = type === 'password' ? 'Mostrar' : 'Ocultar';
});

formCadUsuario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = txtNome.value;
    const email = txtEmail.value;
    const senha = txtSenha.value;
    const confSenha = txtConfSenha.value;

    if(!nome){
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo nome completo obrigatório!";
        return;
    }else if(!email){
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo E-mail obrigatório!";
        return;
    }else if(!senha){
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo senha obrigatório!";
        return;
    }else if(!confSenha){
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo confirme a senha obrigatório!";
        return;
    }else if(senha != confSenha){
        divMensagem.style.color = "red";
        divMensagem.textContent = "As Senhas Informadas Precisam ser Iguais!";
        return;
    }else{
        divMensagem.style.color = "green";
        divMensagem.textContent = "Cadastro Realizado com sucesso!";
        return;

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    }
});
