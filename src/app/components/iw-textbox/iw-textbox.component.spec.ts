import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwTextboxComponent } from './iw-textbox.component';

describe('IwTextboxComponent', () => {
  let component: IwTextboxComponent;
  let fixture: ComponentFixture<IwTextboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwTextboxComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwTextboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
