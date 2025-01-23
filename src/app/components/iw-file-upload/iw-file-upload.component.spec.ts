import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwFileUploadComponent } from './iw-file-upload.component';

describe('IwFileUploadComponent', () => {
  let component: IwFileUploadComponent;
  let fixture: ComponentFixture<IwFileUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwFileUploadComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwFileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
