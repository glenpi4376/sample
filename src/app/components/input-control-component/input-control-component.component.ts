import { Component, EventEmitter, Input, NgModule, OnInit, Output, SimpleChanges } from '@angular/core';
@Component({
  selector: 'lib-base-input',
  template: ``
})
export class InputControlComponent<T> implements OnInit {

model: any;
  @Output() modelChange = new EventEmitter<T>();
  @Input() tabIndex = 0;
  @Input() autoFocus = false;
  @Input()
  required!: boolean;
  @Input()
  disabled!: boolean;
  @Input()
  readonly!: boolean;
  @Input()
  isValid!: string;
  @Input()
  isReadonly!: boolean;
  @Input() value: any;

  @Input()
  label!: string;
  @Input()
  placeholder!: string;
  @Input() validationMessage: string | undefined;
  @Input() warningMessage: string | undefined;
  @Input()
  helpText!: string;
  @Input() size = '';


  @Output() clicked: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() focused: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() blured: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() enterPressed: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() keyPress: EventEmitter<KeyboardEvent> = new EventEmitter<KeyboardEvent>();

  ngOnInit(): void {

  }
  ngOnChanges(changes: SimpleChanges) {
    for (let propertyName in changes) {

      if(propertyName=="value"){
      let value = changes['value'];
      let currentValue = value.currentValue;
      let previousValue = value.previousValue;
      if(currentValue != previousValue)
      {
      this.model = currentValue;
      }
      }
    }
  }

}

@NgModule({
  declarations: [InputControlComponent]
})
export class InputControlModule { }
