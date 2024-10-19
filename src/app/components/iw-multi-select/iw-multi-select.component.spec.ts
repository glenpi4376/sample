import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwMultiSelectComponent } from './iw-multi-select.component';

describe('IwMultiSelectComponent', () => {
  let component: IwMultiSelectComponent;
  let fixture: ComponentFixture<IwMultiSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwMultiSelectComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwMultiSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
