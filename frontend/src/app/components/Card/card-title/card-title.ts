import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-title',
  imports: [],
  templateUrl: './card-title.html',
  styleUrl: './card-title.scss',
})
export class CardTitle {
  @Input() title = '';
  @Input() titleClass = 'movie-title';
}
