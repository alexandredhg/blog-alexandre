const formCadUsuario = document.getElementById("formCadUsuario");
const txtNome = document.getElementById("txtNome");
const txtEmail = document.getElementById("txtEmail");
const txtSenha = document.getElementById("txtSenha");
const toggleSenhaBtn = document.getElementById('toggleSenha');
const txtConfSenha = document.getElementById("txtConfSenha");
const toggleConfSenhaBtn = document.getElementById('toggleConfSenha');
//const togglePasswordButton = document.getElementById('togglePassword') as HTMLButtonElement;
const divMensagem = document.getElementById("divMensagem");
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
    if (!nome) {
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo nome completo obrigatório!";
        return;
    }
    else if (!email) {
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo E-mail obrigatório!";
        return;
    }
    else if (!senha) {
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo senha obrigatório!";
        return;
    }
    else if (!confSenha) {
        divMensagem.style.color = "red";
        divMensagem.textContent = "Campo confirme a senha obrigatório!";
        return;
    }
    else if (senha != confSenha) {
        divMensagem.style.color = "red";
        divMensagem.textContent = "As Senhas Informadas Precisam ser Iguais!";
        return;
    }
    else {
        divMensagem.style.color = "green";
        divMensagem.textContent = "Cadastro Realizado com sucesso!";
        return;
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    }
});
export {};
//# sourceMappingURL=cadUsuario2.js.map