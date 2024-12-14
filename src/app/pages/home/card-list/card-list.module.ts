import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardListComponent } from './card-list.component';



@NgModule({
  exports: [CardListComponent],
  imports: [
    CommonModule,
    CardListComponent

  ]
})
export class CardListModule { }
