export declare class Produto {
    nome: string;
    codigo: string;
    valor: number;
    id: string;
    constructor(nome: string, codigo: string, valor: number);
    cadastrar(): void;
    static listar(): Produto[];
    static excluir(id: string): void;
    static alterar(prodAlterado: Produto): void;
    static buscarProd(id: string): Produto | undefined;
}
//# sourceMappingURL=produto.d.ts.map