import { Component, OnInit } from '@angular/core';
import { Movies } from '../movies';
import { dataMovies } from '../dataMovies';

@Component({
  selector: 'app-movies-list',
  standalone: false,
  templateUrl: './movies-list.component.html',
  styleUrl: './movies-list.component.css',
})
export class MoviesListComponent implements OnInit {
  series: Array<Movies> = [];

  constructor(){}

  getMoviesList(): Array<Movies> {
    return dataMovies;
  }

  ngOninit() {
    this.movies = this.getMoviesList();
  }
}
