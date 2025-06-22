import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, NgModule, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectComponent, NgSelectModule } from '@ng-select/ng-select';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap';
import { IwInputGroupComponent } from '../iw-input-group/iw-input-group.component';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

interface Options {
  id: any;
  value: string;
}

interface Options {
  id: any;
  value: string;
}
@Component({
  selector: 'app-iw-multi-select',
  standalone: true,
  imports: [IwInputGroupComponent,CommonModule,FormsModule,NgSelectModule],
  templateUrl: './iw-multi-select.component.html',
  styleUrl: './iw-multi-select.component.scss'
})

export class IwMultiSelectComponent implements OnInit {
 
  @Input() disabled=true;
  @Input() dropdownPosition: any;
  @ViewChild('name')
  selectElement!: ElementRef;
  @ViewChild('p1', { static: false })
  popover!: NgbPopover;
  @ViewChild('selectcomp')
  selectDropdown!: NgSelectComponent;
  @Input()
  maxwidthClass!: string;
  @Input()
  shortContent!: string;
  isdescrEnabled=false;
  @Input() textDescription=true;
  @Input() footerMaxLength: any;
  @Input()
  popContent!: string;
  @Input()
  popTitle!: string;
  @Input() showStar = true;
  @Input() isDisabled = false;
  @Input()
  labelCol!: string;
  @Input()
  tooltip!: string;
  @Input()
  fieldCol!: string;
  @Input() closeOption=false;
  @Input() footerRequired=false;
  @Input() hideSelected=false;
  @Input() closeOnSelect=true;
  @ViewChild('item')
  nameref!: ElementRef;
  placeholdervisible = true;
  fullWidth!: string;
  size:any;
  @Input()
  label!: string;
  @Input()
  footerVal!: string;
  @Input() footerid: any;
  @Input()
  placeholder!: string;
  @Input() clearable=true;
  @Input() selectedValues: Array<any> = [];
  @Input()
  optionValues!: Array<Options>;
  @Input()
  validationMessage!: string;
  @Input()
  isSubmitted!: boolean;
  @Input() isMultiple = true;
  @Input()
  required!: boolean;
  @Input()
  fieldLabel!: string;
  @Input()
  multiple!: boolean;
  @Input() compareWith: (a: any, b: any) => boolean = (a, b) => a === b;
  optionValue: Options[] = [];
  footerValue:any=''
  @Output() newItemEvent = new EventEmitter<string[]>();
  @Output() blurValChangeEvent = new EventEmitter<string>();
  @Output() footerValEvent = new EventEmitter<any>();
  constructor(private cdr: ChangeDetectorRef) { }
  ngOnInit() {
    // this.optionValues.forEach((optionvalue) => {
    //   this.optionValue.push(optionvalue.value);
    // });
  }
  selectedValue(val: any) {
   
    this.newItemEvent.emit(val);
    this.hideplaceholder();
  }
  ngOnChanges(changes: SimpleChanges) {
   
    for (const propertyName in changes) {
     
      if (propertyName == 'shortContent') {
        const value = changes[propertyName];
        this.cdr.detectChanges();
        // if (this.popover) {
        //   this.popover.close();
        //   setTimeout(() => this.popover.open(), 0);
        // }
        if (value.currentValue != value.previousValue) {
this.shortContent=value.currentValue
this.isdescrEnabled=true;
        }}
      if (propertyName == 'selectedValues') {
   
        const value = changes[propertyName];
        if (value.currentValue != value.previousValue) {
          ;
          if(value.currentValue.length>0)
          {
          this.selectedValues=(value.currentValue);
          }
        }
       
      if(this.selectedValues.length==0){
        this.placeholdervisible=true
      }
      }
      if (propertyName == 'isMultiple') {
   
        const value = changes[propertyName];
        if (value.currentValue != value.previousValue) {
         
          this.isMultiple=(value.currentValue);
         
        }
       
      if(this.selectedValues.length==0){
        this.placeholdervisible=true
      }
      }
      if (propertyName == 'validationMessage') {
   
        const value = changes[propertyName];
        if (value.currentValue != value.previousValue) {
         
          this.validationMessage=(value.currentValue);
         
        }
      }
      if (propertyName == 'closeOption') {
        const value = changes[propertyName];
        if (value.currentValue != value.previousValue) {
         
      this.selectDropdown?.close();
         
     
        }
       
      }


      if (propertyName == 'optionValues') {
        const value = changes[propertyName];
        if (value.currentValue != value.previousValue) {
          ;
let datalist=value.currentValue
          if(Object.keys(value.currentValue).length>0)
          {
            
          this.optionValue=value.currentValue;
          // this.selectedValues.push(this.optionValue[0].value)
          }else{
            this.optionValue=[];
          }
        }
       
      if(this.selectedValues.length==0){
        this.placeholdervisible=true
      }
      }
    }
  }
  toggleWithHelp(popover:any) {
    if (popover.isOpen()) {
      popover.close();
    } else {
      popover.open();
    }
  }
  hideplaceholder(): void {


    this.placeholdervisible = false;
    this.nameref?.nativeElement.focus();
  }
  clearValue(){
    this.selectedValues = [];
  }
  onfooterVal(event:any,id:any){
  console.log(this.footerValue)
  id=this.optionValue.length
   this.footerValEvent.emit({value:this.footerVal,id:id});
  }


  footerEvent(event:any,id:any){


this.footerValue=event
//this.footerValEvent.emit({val:event,id:id});
  }
  resetSearchTerm(selectComp: any): void {
    // Reset the search term when the dropdown loses focus
    
    selectComp.searchTerm = '';
    this.blurValChangeEvent.emit('');
  }
}
