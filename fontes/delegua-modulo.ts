import {
    abrir,
    Arquivo,
    caminhoAbsoluto,
    criarDiretorio,
    criarDiretorioTemporario,
    definirPermissoes,
    diretorioAtual,
    diretorioExiste,
    diretorioPai,
    diretorioPessoal,
    eArquivo,
    eDiretorio,
    escrever,
    escreverTexto,
    existe,
    instanciaEArquivo,
    instanciaEDiretorio,
    juntarCaminhos,
    lerTexto,
    liberar,
    listarDiretorio,
    nomeBase,
    paraTexto,
    recarregar,
    remover,
    renomear,
    sobrescrever
} from ".";

const argumento = (nome: string, tipo: string) => ({ nome, tipo });

/**
 * Arquivo aberto com `abrir`: no node, uma instância de `Arquivo` (com métodos); publicado como
 * `opaco:arquivo`, o tipo da realização llvm, para que as interfaces das realizações sejam idênticas.
 */
const argumentoArquivo = { nome: 'arquivo', tipo: 'Arquivo', tipoPublicado: 'opaco:arquivo' };

const definicaoEArquivo = {
    tipoRetorno: 'lógico',
    funcao: eArquivo,
    argumentos: [
        {
            nome: 'caminhoArquivo',
            tipo: 'texto'
        }
    ]
}

const definicaoEDiretorio = {
    tipoRetorno: 'lógico',
    funcao: eDiretorio,
    argumentos: [
        {
            nome: 'caminhoArquivo',
            tipo: 'texto'
        }
    ]
}

export const DeleguaModuloArquivos = {
    // Classes
    Arquivo: {
        implementacao: Arquivo,
        propriedades: {
            
        },
        metodos: {
            eArquivo: {
                tipoRetorno: 'lógico',
                argumentos: []
            },
            eDiretorio: {
                tipoRetorno: 'lógico',
                argumentos: []
            },
            escrever: {
                tipoRetorno: 'vazio',
                argumentos: [
                    {
                        nome: 'conteudo',
                        tipo: 'texto'
                    }
                ]
            },
            paraTexto: {
                tipoRetorno: 'texto',
                argumentos: []
            },
            recarregar: {
                tipoRetorno: 'vazio',
                argumentos: []
            },
            sobrescrever: {
                tipoRetorno: 'vazio',
                argumentos: [
                    {
                        nome: 'conteudo',
                        tipo: 'texto'
                    }
                ]
            }
        }
    },
    // Métodos
    abrir: {
        tipoRetorno: 'Arquivo',
        tipoRetornoPublicado: 'opaco:arquivo',
        funcao: abrir,
        argumentos: [
            {
                nome: 'caminhoArquivo',
                tipo: 'texto'
            }
        ]
    },
    diretorioAtual: {
        tipoRetorno: 'texto',
        funcao: diretorioAtual,
        argumentos: []
    },
    diretorioExiste: {
        tipoRetorno: 'lógico',
        funcao: diretorioExiste,
        argumentos: [
            {
                nome: 'caminhoArquivo',
                tipo: 'texto'
            }
        ]
    },
    eArquivo: definicaoEArquivo,
    'éArquivo': definicaoEArquivo,
    eDiretorio: definicaoEDiretorio,
    'éDiretório': definicaoEDiretorio,

    // Operações sobre um arquivo aberto com `abrir`, como na realização LLVM.
    paraTexto: {
        tipoRetorno: 'texto',
        funcao: paraTexto,
        argumentos: [argumentoArquivo],
        documentacao: 'Conteúdo carregado do arquivo aberto.'
    },
    escrever: {
        tipoRetorno: 'vazio',
        funcao: escrever,
        argumentos: [argumentoArquivo, argumento('texto', 'texto')],
        documentacao: 'Acrescenta `texto` ao final do arquivo aberto.'
    },
    sobrescrever: {
        tipoRetorno: 'vazio',
        funcao: sobrescrever,
        argumentos: [argumentoArquivo, argumento('texto', 'texto')],
        documentacao: 'Substitui o conteúdo do arquivo aberto por `texto`.'
    },
    recarregar: {
        tipoRetorno: 'vazio',
        funcao: recarregar,
        argumentos: [argumentoArquivo],
        documentacao: 'Lê novamente o conteúdo do arquivo aberto.'
    },
    instanciaEArquivo: {
        tipoRetorno: 'lógico',
        funcao: instanciaEArquivo,
        argumentos: [argumentoArquivo],
        documentacao: 'Se o arquivo aberto é um arquivo.'
    },
    instanciaEDiretorio: {
        tipoRetorno: 'lógico',
        funcao: instanciaEDiretorio,
        argumentos: [argumentoArquivo],
        documentacao: 'Se o arquivo aberto é um diretório.'
    },
    liberar: {
        tipoRetorno: 'vazio',
        funcao: liberar,
        argumentos: [argumentoArquivo],
        documentacao: 'Libera o arquivo aberto antes do fim do seu ciclo de vida.'
    },

    // Sistema de arquivos (lógico: verdadeiro em caso de sucesso).
    existe: { tipoRetorno: 'lógico', funcao: existe, argumentos: [argumento('caminho', 'texto')] },
    criarDiretorio: { tipoRetorno: 'lógico', funcao: criarDiretorio, argumentos: [argumento('caminho', 'texto')] },
    remover: { tipoRetorno: 'lógico', funcao: remover, argumentos: [argumento('caminho', 'texto')] },
    renomear: {
        tipoRetorno: 'lógico',
        funcao: renomear,
        argumentos: [argumento('origem', 'texto'), argumento('destino', 'texto')]
    },
    listarDiretorio: { tipoRetorno: 'texto[]', funcao: listarDiretorio, argumentos: [argumento('caminho', 'texto')] },
    criarDiretorioTemporario: {
        tipoRetorno: 'texto',
        funcao: criarDiretorioTemporario,
        argumentos: [argumento('diretorioPai', 'texto'), argumento('prefixo', 'texto')]
    },
    diretorioPessoal: { tipoRetorno: 'texto', funcao: diretorioPessoal, argumentos: [] },
    lerTexto: { tipoRetorno: 'texto', funcao: lerTexto, argumentos: [argumento('caminho', 'texto')] },
    escreverTexto: {
        tipoRetorno: 'lógico',
        funcao: escreverTexto,
        argumentos: [argumento('caminho', 'texto'), argumento('conteudo', 'texto')]
    },
    definirPermissoes: {
        tipoRetorno: 'lógico',
        funcao: definirPermissoes,
        argumentos: [argumento('caminho', 'texto'), argumento('modo', 'inteiro')]
    },

    // Caminhos.
    juntarCaminhos: {
        tipoRetorno: 'texto',
        funcao: juntarCaminhos,
        argumentos: [argumento('base', 'texto'), argumento('parte', 'texto')]
    },
    diretorioPai: { tipoRetorno: 'texto', funcao: diretorioPai, argumentos: [argumento('caminho', 'texto')] },
    nomeBase: { tipoRetorno: 'texto', funcao: nomeBase, argumentos: [argumento('caminho', 'texto')] },
    caminhoAbsoluto: { tipoRetorno: 'texto', funcao: caminhoAbsoluto, argumentos: [argumento('caminho', 'texto')] }
}