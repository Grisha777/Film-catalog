import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-image',
  imports: [],
  templateUrl: './card-image.html',
  styleUrl: './card-image.scss',
})
export class CardImage {
  @Input() src = '';
  @Input() alt = 'Назчание фильма';
  @Input() imageClass = 'movie-image';
}