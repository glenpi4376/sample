import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwModalPopupComponent } from './iw-modal-popup.component';

describe('IwModalPopupComponent', () => {
  let component: IwModalPopupComponent;
  let fixture: ComponentFixture<IwModalPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwModalPopupComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwModalPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
