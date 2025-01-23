import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStakeholderTypeComponent } from './add-stakeholder-type.component';

describe('AddStakeholderTypeComponent', () => {
  let component: AddStakeholderTypeComponent;
  let fixture: ComponentFixture<AddStakeholderTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddStakeholderTypeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddStakeholderTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
