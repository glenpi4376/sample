import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwInputGroupComponent } from './iw-input-group.component';

describe('IwInputGroupComponent', () => {
  let component: IwInputGroupComponent;
  let fixture: ComponentFixture<IwInputGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwInputGroupComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwInputGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
