export class Produto{
    public id: string;
    constructor(
        public nome: string,
        public codigo: string,
        public valor: number        
    ){
        this.id = crypto.randomUUID();
        this.nome = nome;
        this.codigo = codigo;
        this.valor = valor;
    }

    cadastrar(): void{
        //recupera a lista de adm armazenada no localstored
        const listaProd: Produto[] = JSON.parse(localStorage.getItem("listaProd") || "[]");

        //adiciona o adm atual a lista.
        listaProd.push(this);

        //salva a lista atualizada no localstorage.
        localStorage.setItem("listaProd", JSON.stringify(listaProd));
       
    }

    static listar(): Produto[]{
        const listaProd: Produto[] = JSON.parse(localStorage.getItem("listaProd") || "[]");
        return listaProd;
    }

    static excluir(id: string): void{
        let listaProd: Produto[] = JSON.parse(localStorage.getItem("listaProd") || "[]");
        listaProd = listaProd.filter((prod: Produto) => prod.id !== id);
        localStorage.setItem("listaProd", JSON.stringify(listaProd));
    }

    static alterar(prodAlterado: Produto): void{
        let listaProd: Produto[] = JSON.parse(localStorage.getItem("listaProd") || "[]");
        listaProd = listaProd.map((prod: Produto) => {
            if(prod.id === prodAlterado.id){
                return prodAlterado;
            }
            return prod;
        });
        localStorage.setItem("listaProd", JSON.stringify(listaProd)); 
        
    }

    static buscarProd(id: string){
        let listaProd: Produto[] = this.listar();
        let prod = listaProd.find(prod => prod.id === id);
        return prod;
    }
         
}

     



