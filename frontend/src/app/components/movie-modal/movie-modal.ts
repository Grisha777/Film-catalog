import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../services/model.interfaces';
import { CardImage } from "../Card/card-image/card-image";
import { CardTitle } from "../Card/card-title/card-title";
import { CardYear } from "../Card/card-year/card-year";
import { CardGenres } from "../Card/card-genres/card-genres";
import { CardRating } from "../Card/card-rating/card-rating";

@Component({
  selector: 'app-movie-modal',
  templateUrl: './movie-modal.html',
  styleUrls: ['./movie-modal.scss'],
  imports: [CardImage, CardTitle, CardYear, CardGenres, CardRating],
})

export class MovieModal {
  @Input({ required: true }) movie!: Movie;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
