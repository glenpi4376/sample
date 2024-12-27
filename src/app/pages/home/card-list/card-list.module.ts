import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardListComponent } from './card-list.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  exports: [CardListComponent],
  imports: [
    CommonModule,
    CardListComponent,
    FormsModule

  ]
})
export class CardListModule { }
