import { TestBed } from '@angular/core/testing';
import { TrainingprogrammService } from './trainingprogramm.service';

describe('TrainingprogrammService', () => {
  let service: TrainingprogrammService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrainingprogrammService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
