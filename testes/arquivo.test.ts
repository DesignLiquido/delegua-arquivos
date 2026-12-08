import mock from "mock-fs";

import { abrir, Arquivo, paraTexto } from "../fontes";
import { DeleguaModuloArquivos } from "../fontes/delegua-modulo";

describe('Classe Arquivo', () => {
    beforeAll(() => {
        mock({
            'diretorio/de/mentirinha': {
                'arquivo-texto.txt': 'algum texto aqui',
                'diretorio-vazio': {/** diretório vazio */}
            },
            'caminho/para/algum.png': Buffer.from([8, 6, 7, 5, 3, 0, 9]),
            'algum/outro/caminho': {/** outro diretório vazio */}
        });
    });

    afterAll(() => {
        mock.restore();
    });

    describe('Propriedades e métodos de Arquivo', () => {
        let arquivo: Arquivo;

        beforeAll(async () => {
            arquivo = await abrir({ diretorioBase: 'qualquercoisa'}, 'diretorio/de/mentirinha/arquivo-texto.txt');
        });

        it('eArquivo()', () => {
            expect(arquivo.eArquivo()).toBe(true);
        });

        it('eDiretorio()', () => {
            expect(arquivo.eDiretorio()).toBe(false);
        });

        it('paraTexto()', () => {
            expect(arquivo.paraTexto()).toBe('algum texto aqui');
        });

        it('escrever()', async () => {
            await arquivo.escrever(' teste um dois');
            await arquivo.recarregar();
            expect(arquivo.paraTexto()).toBe('algum texto aqui teste um dois');
        });

        it('sobrescrever()', async () => {
            await arquivo.sobrescrever('teste um dois');
            await arquivo.recarregar();
            expect(arquivo.paraTexto()).toBe('teste um dois');
        });
    });
});
describe('Operações sobre arquivo aberto, como na realização LLVM', () => {
    const interpretador = { diretorioBase: 'qualquercoisa' };

    beforeEach(() => {
        mock({ 'pasta': { 'notas.txt': 'primeira' } });
    });

    afterEach(() => {
        mock.restore();
    });

    it('lê, acrescenta, sobrescreve e recarrega pelo módulo', async () => {
        const m: any = DeleguaModuloArquivos;
        const arquivo = await m.abrir.funcao(interpretador, 'pasta/notas.txt');
        expect(m.paraTexto.funcao(interpretador, arquivo)).toBe('primeira');
        expect(m.instanciaEArquivo.funcao(interpretador, arquivo)).toBe(true);
        expect(m.instanciaEDiretorio.funcao(interpretador, arquivo)).toBe(false);

        await m.escrever.funcao(interpretador, arquivo, ' segunda');
        await m.recarregar.funcao(interpretador, arquivo);
        expect(m.paraTexto.funcao(interpretador, { valor: arquivo })).toBe('primeira segunda');

        await m.sobrescrever.funcao(interpretador, arquivo, 'nova');
        await m.recarregar.funcao(interpretador, arquivo);
        expect(m.paraTexto.funcao(interpretador, arquivo)).toBe('nova');
        expect(() => m.liberar.funcao(interpretador, arquivo)).not.toThrow();
    });

    it('recusa valores que não são arquivos abertos', () => {
        expect(() => paraTexto(interpretador, 'pasta/notas.txt' as any)).toThrow('arquivos.abrir');
    });
});
