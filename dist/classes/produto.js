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
        const listaProd = JSON.parse(localStorage.getItem("listaProd") || "[]");
        //adiciona o adm atual a lista.
        listaProd.push(this);
        //salva a lista atualizada no localstorage.
        localStorage.setItem("listaProd", JSON.stringify(listaProd));
    }
    static listar() {
        const listaProd = JSON.parse(localStorage.getItem("listaProd") || "[]");
        return listaProd;
    }
    static excluir(id) {
        let listaProd = JSON.parse(localStorage.getItem("listaProd") || "[]");
        listaProd = listaProd.filter((prod) => prod.id !== id);
        localStorage.setItem("listaProd", JSON.stringify(listaProd));
    }
    static alterar(prodAlterado) {
        let listaProd = JSON.parse(localStorage.getItem("listaProd") || "[]");
        listaProd = listaProd.map((prod) => {
            if (prod.id === prodAlterado.id) {
                return prodAlterado;
            }
            return prod;
        });
        localStorage.setItem("listaProd", JSON.stringify(listaProd));
    }
    static buscarProd(id) {
        let listaProd = this.listar();
        let prod = listaProd.find(prod => prod.id === id);
        return prod;
    }
}
//# sourceMappingURL=produto.js.map