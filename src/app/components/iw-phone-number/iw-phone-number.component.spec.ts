import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwPhoneNumberComponent } from './iw-phone-number.component';

describe('IwPhoneNumberComponent', () => {
  let component: IwPhoneNumberComponent;
  let fixture: ComponentFixture<IwPhoneNumberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwPhoneNumberComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwPhoneNumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
