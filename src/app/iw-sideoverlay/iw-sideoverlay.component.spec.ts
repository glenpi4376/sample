import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwSideoverlayComponent } from './iw-sideoverlay.component';

describe('IwSideoverlayComponent', () => {
  let component: IwSideoverlayComponent;
  let fixture: ComponentFixture<IwSideoverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwSideoverlayComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwSideoverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
