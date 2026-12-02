
import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root'
})
export class ControleEditoraService {

  editoras: Array<Editora> = [
    { codEditora: 1, nome: 'Saraiva' },
    { codEditora: 2, nome: 'Ática' },
    { codEditora: 3, nome: 'Pearson' }
  ];

  getEditoras(): Array<Editora> {
    return this.editoras;
  }

  getNomeEditora(codEditora: number): string {
    let editora = this.editoras.filter(
      e => e.codEditora == codEditora
    );

    return editora.length > 0
      ? editora[0].nome
      : 'Desconhecida';
  }
}

