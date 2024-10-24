import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwButtonComponent } from './iw-button.component';

describe('IwButtonComponent', () => {
  let component: IwButtonComponent;
  let fixture: ComponentFixture<IwButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwButtonComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
