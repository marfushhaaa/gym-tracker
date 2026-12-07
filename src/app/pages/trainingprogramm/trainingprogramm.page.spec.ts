import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrainingprogrammPage } from './trainingprogramm.page';

describe('TrainingprogrammPage', () => {
  let component: TrainingprogrammPage;
  let fixture: ComponentFixture<TrainingprogrammPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TrainingprogrammPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
