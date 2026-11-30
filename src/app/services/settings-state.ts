import { Service, signal } from '@angular/core';
import { ManagedUser } from '../models/managed-user';

@Service()
export class SettingsState {
  readonly profile = signal<ManagedUser | null>(null);

  readonly loading = signal(false);

  readonly error = signal<string | null>(null);

  readonly successMessage = signal<string | null>(null);
}