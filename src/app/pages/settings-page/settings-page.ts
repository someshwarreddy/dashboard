import { Component, inject, effect, signal, DestroyRef, } from '@angular/core';
import { Store } from '@ngrx/store';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import * as AuthActions from '../../store/auth.actions';
import {
  selectUser,
  selectLoading,
  selectError
} from '../../store/auth.selectors';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Actions, ofType } from '@ngrx/effects';
import { ThemeService } from '../../services/theme';
// import { LanguageService } from '../../services/language';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-settings-page',
  imports: [ReactiveFormsModule],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPage {
  // languageService = inject(LanguageService);

  readonly languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'te', name: 'Telugu' }
  ] as const;
  translate = inject(TranslateService);
  private store = inject(Store);
  private fb = inject(FormBuilder);
  loading = this.store.selectSignal(selectLoading);
  error = this.store.selectSignal(selectError);
  user = this.store.selectSignal(selectUser);
  private actions$ = inject(Actions);
  private destroyRef = inject(DestroyRef);
 readonly themeService = inject(ThemeService);

  theme = this.themeService.theme;
  successMessage = signal<string | null>(null);
  constructor() {
    effect(() => {
      const currentUser = this.user();

      if (currentUser) {
        this.profileForm.patchValue({
          name: currentUser.name,
          email: currentUser.email,
          phone: currentUser.phone ?? ''
        });
      }
    });
    this.actions$
      .pipe(
        ofType(AuthActions.updateProfileSuccess),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.successMessage.set('Profile updated successfully!');
      });
  }
  profileForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['']
  });
  saveProfile(): void {
    this.successMessage.set(null);
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.store.dispatch(
      AuthActions.updateProfile(this.profileForm.getRawValue())
    );
  }
  changeLanguage(language: string): void {
  this.translate.use(language);
  localStorage.setItem('language', language);
}
}
