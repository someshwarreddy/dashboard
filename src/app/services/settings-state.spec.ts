import { TestBed } from '@angular/core/testing';

import { SettingsState } from './settings-state';

describe('SettingsState', () => {
  let service: SettingsState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SettingsState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
