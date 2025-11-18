import { Component, Input, OnInit } from '@angular/core';
import { ICard } from '../../model/card.interface';

@Component({
  selector: 'app-card-one',
  templateUrl: './card-one.component.html',
  styleUrls: ['./card-one.component.scss']
})
export class CardOneComponent implements OnInit {
@Input()postobj!:ICard
  constructor() { }

  ngOnInit(): void {
  }

}
