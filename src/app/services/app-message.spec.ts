import { TestBed } from '@angular/core/testing';

import { AppMessage } from './app-message';

describe('AppMessage', () => {
  let service: AppMessage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppMessage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
