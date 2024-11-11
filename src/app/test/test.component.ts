import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule,
   CarouselModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss',
 
})
export class TestComponent {
  isModalVisible = false;
showFilter="show"
 
  toggleModal() {
    this.isModalVisible = !this.isModalVisible;
    if(this.isModalVisible){
    this.showFilter="show"
    }else{ this.showFilter=""}

  }
} 