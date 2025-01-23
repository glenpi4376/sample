import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwTextareaComponent } from './iw-textarea.component';

describe('IwTextareaComponent', () => {
  let component: IwTextareaComponent;
  let fixture: ComponentFixture<IwTextareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwTextareaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwTextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
