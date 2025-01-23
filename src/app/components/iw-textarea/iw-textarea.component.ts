import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-iw-textarea',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './iw-textarea.component.html',
  styleUrl: './iw-textarea.component.scss'
})
export class IwTextareaComponent {
  @Input() required:boolean=false;
  @Input() type!: string;
  @Input() placeholder!: string;
  @Input() message!: string;
  @Input() validationMessage!: string;
  @Input() className!: string;
  @Input() isSubmitted: boolean=true;
  @Input() fieldLabel! : string;

  @Input() row!:number;

  @Input()
  model!: string;
 
  @Input()
  id!: string;
  ngOnInit(): void {



}
}
