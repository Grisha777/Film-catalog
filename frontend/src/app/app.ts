import { Component, OnInit } from '@angular/core';
import { MovieService } from './services/movie';
import { Movie } from './services/model.interfaces';
import { SearchBar } from "./components/search-bar/search-bar";
import { MovieCard } from "./components/Card/movie-card/movie-card";
import { MovieModal } from "./components/movie-modal/movie-modal";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [SearchBar, MovieCard, MovieModal, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})

export class App implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  selectedMovie: Movie | null = null;
  isLoading = true;
  error: string | null = null;

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.movieService.getMovies().subscribe({
      next: (movies) => {
        this.movies = movies;
        this.filteredMovies = [...movies];
        this.isLoading = false;
      },
      error: (err) => {
        this.error = err.message || 'Ошибка загрузки фильмов';
        this.isLoading = false;
      },
    });
  }

  onSearch(term: string): void {
    if (!term.trim()) {
      this.filteredMovies = [...this.movies];
      return;
    }

    const lowerTerm = term.toLowerCase();
    this.filteredMovies = this.movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(lowerTerm) ||
        movie.genre.some((g) => g.toLowerCase().includes(lowerTerm))
    );
  }

  get showEmptyMessage(): boolean {
    return !this.isLoading && this.filteredMovies.length === 0;
  }

  openMovieDetails(id: number) {
    this.selectedMovie = this.movies.find((m) => m.id === id) || null;
  }

  closeModal() {
    this.selectedMovie = null;
  }
}
