
import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {

  livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'Angular Essencial',
      resumo: 'Aprendendo Angular na prática.',
      autores: ['Ana Souza', 'Carlos Lima']
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'TypeScript na Prática',
      resumo: 'Conhecendo a linguagem TypeScript.',
      autores: ['Maria Silva']
    },
    {
      codigo: 3,
      codEditora: 3,
      titulo: 'Desenvolvimento Web',
      resumo: 'Introdução ao desenvolvimento web.',
      autores: ['João Santos']
    }
  ];

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {
    let maiorCodigo = 0;

    for (let item of this.livros) {
      if (item.codigo > maiorCodigo) {
        maiorCodigo = item.codigo;
      }
    }

    livro.codigo = maiorCodigo + 1;

    this.livros.push(livro);
  }

  excluir(codigo: number): void {
    let indice = this.livros.findIndex(
      livro => livro.codigo === codigo
    );

    if (indice >= 0) {
      this.livros.splice(indice, 1);
    }
  }
}

