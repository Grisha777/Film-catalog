import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-genres',
  imports: [],
  templateUrl: './card-genres.html',
  styleUrl: './card-genres.scss',
})
export class CardGenres {
  @Input() genres: string[] = [];
  @Input() genresClass = 'movie-genres';
  @Input() tagClass = 'movie-genre-tag';
}
