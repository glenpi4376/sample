import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputControlComponentComponent } from './input-control-component.component';

describe('InputControlComponentComponent', () => {
  let component: InputControlComponentComponent;
  let fixture: ComponentFixture<InputControlComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputControlComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InputControlComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
