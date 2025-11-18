import { Component, OnInit } from '@angular/core';
import { ICard } from '../../model/card.interface';
import { postArr } from '../../const/cart';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {
cardpost:Array<ICard>=postArr

  constructor() { }

  ngOnInit(): void {
  }

}
