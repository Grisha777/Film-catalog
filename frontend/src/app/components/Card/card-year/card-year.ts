import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-year',
  imports: [],
  templateUrl: './card-year.html',
  styleUrl: './card-year.scss',
})
export class CardYear {
  @Input() year = 2025;
  @Input() yearClass = 'movie-year';
}
