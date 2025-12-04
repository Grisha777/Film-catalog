import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.scss'],
  imports: [FormsModule],
})
export class SearchBar {
  searchFilm = '';

  @Output() search = new EventEmitter<string>();

  onSearch() {
    this.search.emit(this.searchFilm);
  }
}
