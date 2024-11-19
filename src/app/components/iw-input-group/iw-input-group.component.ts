import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
interface Options {
  id: any;
  value: string;
}  
@Component({
  selector: 'app-iw-input-group',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,FormsModule ],
  templateUrl: './iw-input-group.component.html',
  styleUrl: './iw-input-group.component.scss'
})

export class IwInputGroupComponent {
  @Input() label: string="";
  @Input() placeholder: string="";
  @Input() selectedValues: Array<any> = [];
  @Input() optionValues: Array<Options>=[];
  @Input() validationMessage: string="";
  @Input() isSubmitted: boolean=false;
  @Input() isMultiple: boolean=true;
  @Input() required: boolean=false;
  @Input() fieldLabel: string="";
  @Input() multiple: boolean=false;
  optionValue: any[] = [];
  @Output() newItemEvent = new EventEmitter<string[]>();

  ngOnInit() {
    this.optionValues.forEach((optionvalue) => {
      this.optionValue.push(optionvalue.value);
    });
  }
  selectedValue(val: any) {
    this.newItemEvent.emit(this.selectedValues);
  }
  ngOnChanges(changes: SimpleChanges) {
    for (let propertyName in changes) {
      if (propertyName == 'selectedValues') {
        let value = changes[propertyName];
        if (value.currentValue != value.previousValue) {
          this.selectedValues.push(value.currentValue);
        }
      }
    }
  }
  clearValue(){
    this.selectedValues=[];
  }
}
