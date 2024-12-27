import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-side-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-modal.component.html',
  styleUrl: './side-modal.component.scss'
})
export class SideModalComponent {


 @Input() isModalVisible = true;
 @Input() title = '';
  clearclick=true;
 toggleModel:any=false;
showFilter="show"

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
