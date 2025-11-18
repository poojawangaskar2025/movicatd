import { Component, OnInit } from '@angular/core';
import { Imovie } from '../../model/mobile.interface';
import { movieArray } from '../../const/mobile';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
moviecard:Array<Imovie>=movieArray
  constructor() { }

  ngOnInit(): void {
  }

}
