import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Componente1 } from './componente1/componente1';
import { Esercizio1 } from './esercizio1/esercizio1';
import { Esercizio2 } from './esercizio2/esercizio2';
import { Esercizio3 } from './esercizio3/esercizio3';
import { CommonModule } from '@angular/common';
import { Post } from './post/post';

interface PostType {
  titolo: string;
  testo: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Esercizio1, Esercizio2, Esercizio3, Componente1, Post, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  posts: PostType[] = [
    {
      titolo: 'titolo1',
      testo: 'esempio di testo1'
    },
    {
      titolo: 'titolo2',
      testo: 'esempio di testo2'
    },
    {
      titolo: 'titolo3',
      testo: 'esempio di testo3esempio di testo3esempio di testo3esempio di testo3esempio di testo3esempio di testo3'
    }
  ];
  messaggio = "Ciao questo è un testo dall'app.ts"

  get filteredPost() 
  {
    return this.posts.filter(post => post.testo.length <= 20);
  }
}
