import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../../services/model.interfaces';
import { CardImage } from "../card-image/card-image";
import { CardTitle } from "../card-title/card-title";
import { CardYear } from "../card-year/card-year";

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.html',
  styleUrls: ['./movie-card.scss'],
  imports: [CardImage, CardTitle, CardYear],
})
export class MovieCard {
  @Input() movie!: Movie;
  @Output() viewDetails = new EventEmitter<number>();

  onViewDetails() {
    this.viewDetails.emit(this.movie.id);
  }
}
