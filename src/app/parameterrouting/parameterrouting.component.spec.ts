import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterroutingComponent } from './parameterrouting.component';

describe('ParameterroutingComponent', () => {
  let component: ParameterroutingComponent;
  let fixture: ComponentFixture<ParameterroutingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterroutingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ParameterroutingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
