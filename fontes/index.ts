import { Arquivo } from './arquivo';
import { SistemaArquivosNode } from './infraestruturas/sistema-arquivos-node';
import { ServicoArquivos } from './servico-arquivos';

const servicoArquivosPadrao = new ServicoArquivos(new SistemaArquivosNode());

/**
 * Abre um arquivo, lê o conteúdo dele, e retorna um descritor dele.
 * @param interpretador A instância do interpretador, que tem por padrão um `diretorioBase` definido.
 * @param caminhoArquivo O caminho do arquivo.
 * @returns Um descritor para o arquivo.
 */
export async function abrir(interpretador: { diretorioBase: string }, caminhoArquivo: string): Promise<Arquivo> {
    return servicoArquivosPadrao.abrir(interpretador, caminhoArquivo);
}

/**
 *
 * @returns
 */
export function diretorioAtual(): string {
    return servicoArquivosPadrao.diretorioAtual();
}

/**
 *
 * @param interpretador A instância do interpretador, que tem por padrão um `diretorioBase` definido.
 * @param caminhoDiretorio O caminho do diretório
 * @returns `true` se o diretório existe, e `false` em caso contrário.
 */
export async function diretorioExiste(interpretador: { diretorioBase: string }, caminhoDiretorio: string): Promise<boolean> {
    return servicoArquivosPadrao.diretorioExiste(interpretador, caminhoDiretorio);
}

/**
 *
 * @param interpretador A instância do interpretador, que tem por padrão um `diretorioBase` definido.
 * @param caminhoArquivoOuDiretorio O caminho a ser testado.
 * @returns
 */
export async function eArquivo(interpretador: { diretorioBase: string }, caminhoArquivoOuDiretorio: string): Promise<boolean> {
    return servicoArquivosPadrao.eArquivo(interpretador, caminhoArquivoOuDiretorio);
}

/**
 *
 * @param interpretador A instância do interpretador, que tem por padrão um `diretorioBase` definido.
 * @param caminhoArquivoOuDiretorio O caminho a ser testado.
 * @returns
 */
export async function eDiretorio(interpretador: { diretorioBase: string }, caminhoArquivoOuDiretorio: string): Promise<boolean> {
    return servicoArquivosPadrao.eDiretorio(interpretador, caminhoArquivoOuDiretorio);
}

// Operações com a mesma interface do módulo `arquivos` da realização LLVM.
type Interpretador = { diretorioBase: string };

export async function existe(interpretador: Interpretador, caminho: string): Promise<boolean> {
    return servicoArquivosPadrao.existe(interpretador, caminho);
}

export async function criarDiretorio(interpretador: Interpretador, caminho: string): Promise<boolean> {
    return servicoArquivosPadrao.criarDiretorio(interpretador, caminho);
}

export async function remover(interpretador: Interpretador, caminho: string): Promise<boolean> {
    return servicoArquivosPadrao.remover(interpretador, caminho);
}

export async function renomear(interpretador: Interpretador, origem: string, destino: string): Promise<boolean> {
    return servicoArquivosPadrao.renomear(interpretador, origem, destino);
}

export async function listarDiretorio(interpretador: Interpretador, caminho: string): Promise<string[]> {
    return servicoArquivosPadrao.listarDiretorio(interpretador, caminho);
}

export async function criarDiretorioTemporario(interpretador: Interpretador, diretorioPai: string, prefixo: string): Promise<string | null> {
    return servicoArquivosPadrao.criarDiretorioTemporario(interpretador, diretorioPai, prefixo);
}

export function diretorioPessoal(): string | null {
    return servicoArquivosPadrao.diretorioPessoal();
}

export async function lerTexto(interpretador: Interpretador, caminho: string): Promise<string | null> {
    return servicoArquivosPadrao.lerTexto(interpretador, caminho);
}

export async function escreverTexto(interpretador: Interpretador, caminho: string, conteudo: string): Promise<boolean> {
    return servicoArquivosPadrao.escreverTexto(interpretador, caminho, conteudo);
}

export async function definirPermissoes(interpretador: Interpretador, caminho: string, modo: number): Promise<boolean> {
    return servicoArquivosPadrao.definirPermissoes(interpretador, caminho, modo);
}

export function juntarCaminhos(_interpretador: Interpretador, base: string, parte: string): string {
    return servicoArquivosPadrao.juntarCaminhos(base, parte);
}

export function diretorioPai(_interpretador: Interpretador, caminho: string): string {
    return servicoArquivosPadrao.diretorioPai(caminho);
}

export function nomeBase(_interpretador: Interpretador, caminho: string): string {
    return servicoArquivosPadrao.nomeBase(caminho);
}

export function caminhoAbsoluto(interpretador: Interpretador, caminho: string): string | null {
    return servicoArquivosPadrao.caminhoAbsoluto(interpretador, caminho);
}

// Operações sobre um arquivo aberto com `abrir`, com a mesma interface da realização LLVM
// (`arquivos.paraTexto(arquivo)`). Equivalem aos métodos da classe `Arquivo`.

/** O arquivo aberto recebido do interpretador, que pode chegar envolto em `{ valor }`. */
function comoArquivo(arquivo: any): Arquivo {
    const valor = arquivo instanceof Arquivo ? arquivo : arquivo?.valor;
    if (!(valor instanceof Arquivo)) {
        throw new Error('Esperado um arquivo aberto com `arquivos.abrir`.');
    }
    return valor;
}

export function paraTexto(_interpretador: Interpretador, arquivo: Arquivo): string {
    return comoArquivo(arquivo).paraTexto();
}

export async function escrever(_interpretador: Interpretador, arquivo: Arquivo, texto: string): Promise<void> {
    await comoArquivo(arquivo).escrever(texto);
}

export async function sobrescrever(_interpretador: Interpretador, arquivo: Arquivo, texto: string): Promise<void> {
    await comoArquivo(arquivo).sobrescrever(texto);
}

export async function recarregar(_interpretador: Interpretador, arquivo: Arquivo): Promise<void> {
    await comoArquivo(arquivo).recarregar();
}

export function instanciaEArquivo(_interpretador: Interpretador, arquivo: Arquivo): boolean {
    return comoArquivo(arquivo).eArquivo();
}

export function instanciaEDiretorio(_interpretador: Interpretador, arquivo: Arquivo): boolean {
    return comoArquivo(arquivo).eDiretorio();
}

/** No Node.js, a memória do arquivo é liberada pelo coletor de lixo: nada a fazer além de validar o argumento. */
export function liberar(_interpretador: Interpretador, arquivo: Arquivo): void {
    comoArquivo(arquivo);
}

export * from './arquivo';
export * from './interfaces';
export * from './infraestruturas';
export * from './servico-arquivos';
