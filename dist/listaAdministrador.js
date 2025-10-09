import { Administrador } from "./classes/administrador.js";
window.onload = () => {
    const listaAdm = Administrador.listar();
    const tabela = document.getElementById("tabela-adm");
    tabela.innerHTML = `
    <tr>
        <th>Nome</Th>
        <th>E-mail</th>
    </tr>
    `;
    listaAdm.forEach(adm => {
        const linha = tabela.insertRow();
        linha.insertCell().textContent = adm.nome;
        linha.insertCell().textContent = adm.email;
    });
};
//# sourceMappingURL=listaAdministrador.js.map