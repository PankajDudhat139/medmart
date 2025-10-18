import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WellnessBox } from './wellness-box';

describe('WellnessBox', () => {
  let component: WellnessBox;
  let fixture: ComponentFixture<WellnessBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WellnessBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WellnessBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
