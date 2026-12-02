
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Livro } from '../livro';
import { Editora } from '../editora';

import { ControleEditoraService } from '../controle-editora';
import { ControleLivrosService } from '../controle-livros';

@Component({
  selector: 'app-livro-dados',
  standalone: false,
  templateUrl: './livro-dados.html',
  styleUrls: ['./livro-dados.css']
})
export class LivroDadosComponent implements OnInit {

  livro: Livro = new Livro();

  autoresForm: string = '';

  editoras: Array<Editora> = [];

  constructor(
    private servEditora: ControleEditoraService,
    private servLivros: ControleLivrosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
  }

  incluir = (): void => {

    this.livro.autores = this.autoresForm
      .split(/\r?\n/)
      .map(autor => autor.trim())
      .filter(autor => autor.length > 0);

    this.servLivros.incluir(this.livro);

    this.router.navigateByUrl('/lista');
  };
}

