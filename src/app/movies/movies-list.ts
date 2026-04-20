import { Component, OnInit } from '@angular/core';
import { Movie } from '../movies';
import { dataMovies } from '../dataMovies';
import { MovieService } from '../movies.service';

@Component({
  selector: 'app-movies-list',
  standalone: false,
  templateUrl: './movies-list.component.html',
  styleUrl: './movies-list.component.css',
})
export class MoviesListComponent implements OnInit {
  Movies: Array<Movie> = [];

  constructor(private moviesService: MovieService) {}

  getMoviesList(): Array<Movie> {
    this.moviesService.getMovies().subscribe((data) => {
      this.Movies = data;
    });
    return this.Movies;
  }

  ngOnInit() {
    this.getMoviesList();
  }
}