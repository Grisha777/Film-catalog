import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-rating',
  imports: [],
  templateUrl: './card-rating.html',
  styleUrl: './card-rating.scss',
})
export class CardRating {
  @Input() rating = 0;
  @Input() ratingClass = 'movie-rating';
}
