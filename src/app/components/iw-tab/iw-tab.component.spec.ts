import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwTabComponent } from './iw-tab.component';

describe('IwTabComponent', () => {
  let component: IwTabComponent;
  let fixture: ComponentFixture<IwTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
