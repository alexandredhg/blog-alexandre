export class Produto {
    constructor(nome, codigo, valor) {
        this.nome = nome;
        this.codigo = codigo;
        this.valor = valor;
        this.id = crypto.randomUUID();
        this.nome = nome;
        this.codigo = codigo;
        this.valor = valor;
    }
    cadastrar() {
        //recupera a lista de adm armazenada no localstored
        const listaProduto = JSON.parse(localStorage.getItem("listaProduto") || "[]");
        //adiciona o adm atual a lista.
        listaProduto.push(this);
        //salva a lista atualizada no localstorage.
        localStorage.setItem("listaProduto", JSON.stringify(listaProduto));
    }
    static listar() {
        const listaProduto = JSON.parse(localStorage.getItem("listaProduto") || "[]");
        return listaProduto;
    }
    static excluir(id) {
        let listaProduto = JSON.parse(localStorage.getItem("listaProduto") || "[]");
        listaProduto = listaProduto.filter((produto) => produto.id !== id);
        localStorage.setItem("listaProduto", JSON.stringify(listaProduto));
    }
}
//# sourceMappingURL=produto2.js.map