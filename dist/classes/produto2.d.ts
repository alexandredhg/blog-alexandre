export declare class Produto {
    nome: string;
    codigo: number;
    valor: number;
    id: string;
    constructor(nome: string, codigo: number, valor: number);
    cadastrar(): void;
    static listar(): Produto[];
    static excluir(id: string): void;
}
//# sourceMappingURL=produto2.d.ts.map