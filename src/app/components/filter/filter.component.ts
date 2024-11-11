import { Component, EventEmitter, Input, input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent { 
  @Input() isModalVisible = false;
  clearclick=true;
 toggleModel:any=false;
showFilter="show"
filterItems = [
  { label: 'Budget', open: false },
  { label: 'Zip Code', open: false },
  { label: 'Experience', open: false },
  { label: 'Style', open: false },
  { label: 'Project Type', open: false },
  { label: 'Ratings', open: false }
];
src="../../"
toggleAccordion(item: any) {
  item.open = !item.open;
}
  toggleModal() {
    this.isModalVisible = !this.isModalVisible;
    if(this.isModalVisible){
    this.showFilter="show"
    }else{ this.showFilter=""}

  }
  onFilterApply(){
    this.clearclick=false;
  }
  ngOnChanges(changes: SimpleChanges) {
    for (let propertyName in changes) {

      if(propertyName=="isModalVisible"){
      let value = changes['isModalVisible'];
      let currentValue = value.currentValue;
      let previousValue = value.previousValue;
      if(currentValue != previousValue)
      {
        if(this.isModalVisible){
          this.clearclick=true;
        }
      }}}}
} 