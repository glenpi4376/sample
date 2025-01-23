import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-iw-modal-popup',
  standalone: true,
  imports: [],
  templateUrl: './iw-modal-popup.component.html',
  styleUrl: './iw-modal-popup.component.scss'
})
export class IwModalPopupComponent {
    @Output() categorySelectedEvent = new EventEmitter<string>();
    
    @Input() title='';
  constructor(public activeModal: NgbActiveModal){}
ngonInit(){

}
}
